import os
import joblib
import pandas as pd
import numpy as np
from typing import Dict, Any, List

CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(CURRENT_DIR, "models")

C2_MODEL_PATH = os.path.join(MODEL_DIR, "c2_flow_classifier.joblib")
C2_SCALER_PATH = os.path.join(MODEL_DIR, "c2_flow_scaler.joblib")

UPI_MODEL_PATH = os.path.join(MODEL_DIR, "upi_fraud_classifier.joblib")
UPI_SCALER_PATH = os.path.join(MODEL_DIR, "upi_fraud_scaler.joblib")

class MLForensicInferenceEngine:
    """
    Central inference engine loading trained Random Forest & Gradient Boosting models
    for real-time anomaly detection and risk scoring.
    """
    def __init__(self):
        self.c2_model = None
        self.c2_scaler = None
        self.upi_model = None
        self.upi_scaler = None
        self._load_models()

    def _load_models(self):
        try:
            if os.path.exists(C2_MODEL_PATH) and os.path.exists(C2_SCALER_PATH):
                self.c2_model = joblib.load(C2_MODEL_PATH)
                self.c2_scaler = joblib.load(C2_SCALER_PATH)
        except Exception as e:
            print(f"[!] Warning: Failed loading C2 model: {e}")

        try:
            if os.path.exists(UPI_MODEL_PATH) and os.path.exists(UPI_SCALER_PATH):
                self.upi_model = joblib.load(UPI_MODEL_PATH)
                self.upi_scaler = joblib.load(UPI_SCALER_PATH)
        except Exception as e:
            print(f"[!] Warning: Failed loading UPI model: {e}")

    def predict_c2_flow(self, flow_features: Dict[str, Any]) -> Dict[str, Any]:
        """
        Runs network traffic flow features against the C2 beacon Random Forest classifier.
        """
        from services.ml.c2_flow_model import FEATURE_NAMES

        # Fallback default features if partial payload provided
        defaults = {
            "flow_duration_ms": 1500.0,
            "total_fwd_packets": 10,
            "total_bwd_packets": 12,
            "fwd_packet_len_mean": 300.0,
            "bwd_packet_len_mean": 800.0,
            "flow_bytes_per_sec": 20000.0,
            "flow_packets_per_sec": 15.0,
            "packet_inter_arrival_mean": 25.0,
            "packet_inter_arrival_std": 20.0,
            "syn_flag_count": 1,
            "rst_flag_count": 0,
            "ack_flag_count": 20,
            "down_up_ratio": 1.5,
            "avg_packet_size": 550.0
        }
        merged = {k: flow_features.get(k, defaults[k]) for k in FEATURE_NAMES}
        df = pd.DataFrame([merged])[FEATURE_NAMES]

        if self.c2_model and self.c2_scaler:
            X_scaled = self.c2_scaler.transform(df)
            prob = float(self.c2_model.predict_proba(X_scaled)[0, 1])
            is_c2 = bool(prob >= 0.5)
        else:
            # Deterministic heuristic fallback if model weights missing
            prob = 0.92 if merged["packet_inter_arrival_std"] < 5.0 and merged["flow_duration_ms"] > 30000 else 0.08
            is_c2 = prob >= 0.5

        # Key attribution factors
        explanations = []
        if merged["packet_inter_arrival_std"] < 5.0:
            explanations.append(f"Low packet inter-arrival jitter ({merged['packet_inter_arrival_std']:.1f}ms) indicates automated beacon timer")
        if merged["flow_duration_ms"] > 20000:
            explanations.append(f"Extended persistent TCP session ({merged['flow_duration_ms']:.0f}ms)")
        if merged["avg_packet_size"] < 150:
            explanations.append("Small average packet size consistent with heartbeat pings")

        return {
            "is_anomaly": is_c2,
            "confidence_score": round(prob, 4),
            "threat_category": "COMMAND_AND_CONTROL_BEACON" if is_c2 else "BENIGN_NETWORK_TRAFFIC",
            "attributions": explanations,
            "mitre_technique": "T1071.001 - Web Protocols (C2)" if is_c2 else None
        }

    def predict_upi_fraud(self, upi_features: Dict[str, Any]) -> Dict[str, Any]:
        """
        Runs financial transfer features against the UPI Mule Fraud Gradient Boosting classifier.
        """
        from services.ml.upi_fraud_model import FEATURE_NAMES

        defaults = {
            "amount_inr": 2500.0,
            "hour_of_day": 14.0,
            "account_age_days": 365.0,
            "is_new_recipient": 0,
            "prior_avg_amount": 2000.0,
            "amount_to_avg_ratio": 1.25,
            "time_since_last_txn_sec": 7200.0,
            "velocity_past_1hr": 0,
            "is_immediate_after_credential_access": 0,
            "is_round_amount": 0,
            "mule_vpa_suspicion_score": 0.05
        }
        merged = {k: upi_features.get(k, defaults[k]) for k in FEATURE_NAMES}
        df = pd.DataFrame([merged])[FEATURE_NAMES]

        if self.upi_model and self.upi_scaler:
            X_scaled = self.upi_scaler.transform(df)
            prob = float(self.upi_model.predict_proba(X_scaled)[0, 1])
            is_fraud = bool(prob >= 0.5)
        else:
            prob = 0.96 if merged["is_immediate_after_credential_access"] == 1 or merged["amount_inr"] > 40000 else 0.04
            is_fraud = prob >= 0.5

        explanations = []
        if merged["is_immediate_after_credential_access"] == 1:
            explanations.append("Transfer executed immediately following endpoint credential access (<300s)")
        if merged["amount_inr"] >= 25000:
            explanations.append(f"High lump-sum transfer (INR {merged['amount_inr']:,.2f}) deviating from historical baseline")
        if merged["mule_vpa_suspicion_score"] > 0.5:
            explanations.append(f"Beneficiary VPA matches known high-risk mule ring pattern ({merged['mule_vpa_suspicion_score']:.2f})")
        if merged["is_new_recipient"] == 1:
            explanations.append("First-time unverified beneficiary destination")

        return {
            "is_fraud": is_fraud,
            "fraud_probability": round(prob, 4),
            "threat_category": "MULE_ACCOUNT_EXFILTRATION" if is_fraud else "LEGITIMATE_TRANSACTION",
            "attributions": explanations,
            "bsa_relevance": "Section 63 Corroboration: Financial Exfiltration Event" if is_fraud else None
        }

# Global singleton
ml_engine = MLForensicInferenceEngine()
