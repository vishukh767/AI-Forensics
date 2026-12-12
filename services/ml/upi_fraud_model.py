import os
import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, roc_auc_score
from sklearn.model_selection import train_test_split

MODEL_DIR = os.path.join(os.path.dirname(__file__), "models")
os.makedirs(MODEL_DIR, exist_ok=True)
MODEL_PATH = os.path.join(MODEL_DIR, "upi_fraud_classifier.joblib")
SCALER_PATH = os.path.join(MODEL_DIR, "upi_fraud_scaler.joblib")

FEATURE_NAMES = [
    "amount_inr",
    "hour_of_day",
    "account_age_days",
    "is_new_recipient",
    "prior_avg_amount",
    "amount_to_avg_ratio",
    "time_since_last_txn_sec",
    "velocity_past_1hr",
    "is_immediate_after_credential_access",
    "is_round_amount",
    "mule_vpa_suspicion_score"
]

def generate_upi_fraud_dataset(n_samples: int = 15000, random_state: int = 42) -> pd.DataFrame:
    """
    Generates a calibrated realistic dataset modelled on PaySim / NPCI UPI fraud vectors:
    - Benign: routine merchant/P2P transfers, typical daylight hours, gradual velocity, existing payees.
    - Mule Fraud: abrupt high amounts right after credential dumping (time delta < 300s), round amounts, 
      novel unverified VPA recipients, unusual nighttime execution.
    """
    np.random.seed(random_state)
    n_benign = int(n_samples * 0.90)
    n_fraud = n_samples - n_benign

    # 1. Benign Transfers
    benign_amounts = np.random.exponential(scale=1800, size=n_benign) + 50
    benign_avg = np.random.exponential(scale=1900, size=n_benign) + 100
    benign_data = {
        "amount_inr": benign_amounts.clip(10, 100000),
        "hour_of_day": np.random.normal(loc=14, scale=4, size=n_benign).clip(6, 22),
        "account_age_days": np.random.exponential(scale=450, size=n_benign) + 30,
        "is_new_recipient": np.random.choice([0, 1], size=n_benign, p=[0.78, 0.22]),
        "prior_avg_amount": benign_avg,
        "amount_to_avg_ratio": (benign_amounts / benign_avg).clip(0.05, 5.0),
        "time_since_last_txn_sec": np.random.exponential(scale=36000, size=n_benign) + 120,
        "velocity_past_1hr": np.random.poisson(lam=0.4, size=n_benign).clip(0, 4),
        "is_immediate_after_credential_access": np.zeros(n_benign, dtype=int),
        "is_round_amount": np.random.choice([0, 1], size=n_benign, p=[0.75, 0.25]),
        "mule_vpa_suspicion_score": np.random.beta(a=1, b=8, size=n_benign).clip(0, 0.4),
        "label": np.zeros(n_benign, dtype=int)
    }

    # 2. Automated Fraud & Mule Exfiltration
    fraud_amounts = np.random.choice([25000, 50000, 95000, 99999, 45000, 30000], size=n_fraud) + np.random.normal(0, 10, n_fraud)
    fraud_avg = np.random.exponential(scale=800, size=n_fraud) + 200
    fraud_data = {
        "amount_inr": fraud_amounts.clip(10000, 100000),
        "hour_of_day": np.random.choice([2, 3, 4, 18, 19, 23], size=n_fraud),
        "account_age_days": np.random.exponential(scale=200, size=n_fraud) + 10,
        "is_new_recipient": np.ones(n_fraud, dtype=int),
        "prior_avg_amount": fraud_avg,
        "amount_to_avg_ratio": (fraud_amounts / fraud_avg).clip(10.0, 150.0),
        "time_since_last_txn_sec": np.random.exponential(scale=180, size=n_fraud) + 10,
        "velocity_past_1hr": np.random.poisson(lam=3, size=n_fraud) + 1,
        "is_immediate_after_credential_access": np.random.choice([1, 0], size=n_fraud, p=[0.92, 0.08]),
        "is_round_amount": np.ones(n_fraud, dtype=int),
        "mule_vpa_suspicion_score": np.random.beta(a=8, b=2, size=n_fraud).clip(0.65, 0.99),
        "label": np.ones(n_fraud, dtype=int)
    }

    df_benign = pd.DataFrame(benign_data)
    df_fraud = pd.DataFrame(fraud_data)
    df = pd.concat([df_benign, df_fraud], ignore_index=True).sample(frac=1.0, random_state=random_state).reset_index(drop=True)
    return df

def train_upi_model():
    print("[*] Generating calibrated NPCI/PaySim UPI transactions dataset (15,000 records)...")
    df = generate_upi_fraud_dataset()

    X = df[FEATURE_NAMES]
    y = df["label"]

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

    print("[*] Fitting StandardScaler for financial features...")
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    print("[*] Training GradientBoostingClassifier (n_estimators=120, learning_rate=0.08)...")
    clf = GradientBoostingClassifier(n_estimators=120, learning_rate=0.08, max_depth=5, random_state=42)
    clf.fit(X_train_scaled, y_train)

    y_pred = clf.predict(X_test_scaled)
    y_proba = clf.predict_proba(X_test_scaled)[:, 1]

    print("\n--- UPI Mule / Fraud Classification Report ---")
    print(classification_report(y_test, y_pred, target_names=["LEGITIMATE_TXN", "UNAUTHORIZED_MULE_TXN"]))
    roc_score = roc_auc_score(y_test, y_proba)
    print(f"[*] ROC-AUC Score: {roc_score:.4f}")

    joblib.dump(clf, MODEL_PATH)
    joblib.dump(scaler, SCALER_PATH)
    print(f"[+] Saved UPI fraud model to {MODEL_PATH}")
    print(f"[+] Saved UPI scaler to {SCALER_PATH}")
    return clf, scaler

class UPIFraudPredictor:
    def __init__(self):
        if not os.path.exists(MODEL_PATH) or not os.path.exists(SCALER_PATH):
            train_upi_model()
        self.model = joblib.load(MODEL_PATH)
        self.scaler = joblib.load(SCALER_PATH)

    def score_transaction(self, txn_features: dict) -> dict:
        row = [txn_features.get(f, 0.0) for f in FEATURE_NAMES]
        X = np.array([row])
        X_scaled = self.scaler.transform(X)
        proba = self.model.predict_proba(X_scaled)[0]
        fraud_prob = float(proba[1])
        is_fraud = fraud_prob >= 0.50

        return {
            "verdict": "UNAUTHORIZED_MULE_TRANSFER" if is_fraud else "LEGITIMATE_TRANSFER",
            "fraud_probability": round(fraud_prob, 4),
            "confidence_score": round(max(proba), 4),
            "risk_rating": "CRITICAL" if fraud_prob > 0.85 else ("ELEVATED" if is_fraud else "LOW"),
            "mitre_technique": "T1565.001 (Data Manipulation: Financial Fraud)" if is_fraud else "N/A"
        }

if __name__ == "__main__":
    train_upi_model()
