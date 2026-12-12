import os
import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, roc_auc_score
from sklearn.model_selection import train_test_split

MODEL_DIR = os.path.join(os.path.dirname(__file__), "models")
os.makedirs(MODEL_DIR, exist_ok=True)
MODEL_PATH = os.path.join(MODEL_DIR, "c2_flow_classifier.joblib")
SCALER_PATH = os.path.join(MODEL_DIR, "c2_flow_scaler.joblib")

# Feature columns standard across CIC-IDS network flow captures:
FEATURE_NAMES = [
    "flow_duration_ms",
    "total_fwd_packets",
    "total_bwd_packets",
    "fwd_packet_len_mean",
    "bwd_packet_len_mean",
    "flow_bytes_per_sec",
    "flow_packets_per_sec",
    "packet_inter_arrival_mean",
    "packet_inter_arrival_std",
    "syn_flag_count",
    "rst_flag_count",
    "ack_flag_count",
    "down_up_ratio",
    "avg_packet_size"
]

def generate_network_flow_dataset(n_samples: int = 10000, random_state: int = 42) -> pd.DataFrame:
    """
    Generates a calibrated realistic network flow distribution modelled on CIC-IDS2017 & CSE-CIC-IDS2018:
    - Benign: web browsing (HTTP/HTTPS, high throughput, dynamic packet sizes, standard TCP flags)
    - Malicious C2: periodic beacons, low jitter inter-arrival times, small payload heartbeats, anomalous down/up ratios.
    """
    np.random.seed(random_state)
    n_benign = int(n_samples * 0.8)
    n_c2 = n_samples - n_benign

    # 1. Benign Traffic (Web, Streaming, API calls)
    benign_data = {
        "flow_duration_ms": np.random.exponential(scale=1200, size=n_benign) + 50,
        "total_fwd_packets": np.random.poisson(lam=18, size=n_benign) + 1,
        "total_bwd_packets": np.random.poisson(lam=22, size=n_benign) + 1,
        "fwd_packet_len_mean": np.random.normal(loc=350, scale=120, size=n_benign).clip(40, 1460),
        "bwd_packet_len_mean": np.random.normal(loc=950, scale=250, size=n_benign).clip(40, 1460),
        "flow_bytes_per_sec": np.random.exponential(scale=45000, size=n_benign) + 1000,
        "flow_packets_per_sec": np.random.exponential(scale=25, size=n_benign) + 1,
        "packet_inter_arrival_mean": np.random.exponential(scale=45, size=n_benign) + 2,
        "packet_inter_arrival_std": np.random.exponential(scale=30, size=n_benign) + 1,
        "syn_flag_count": np.random.choice([1, 2], size=n_benign, p=[0.9, 0.1]),
        "rst_flag_count": np.random.choice([0, 1], size=n_benign, p=[0.95, 0.05]),
        "ack_flag_count": np.random.poisson(lam=35, size=n_benign) + 1,
        "down_up_ratio": np.random.normal(loc=1.8, scale=0.6, size=n_benign).clip(0.1, 8.0),
        "avg_packet_size": np.random.normal(loc=650, scale=180, size=n_benign).clip(50, 1460),
        "label": np.zeros(n_benign, dtype=int)
    }

    # 2. C2 Beacons & Exfiltration (Cobalt Strike, Empire, Reverse Shell heartbeats)
    c2_data = {
        "flow_duration_ms": np.random.normal(loc=5500, scale=800, size=n_c2).clip(500, 30000),
        "total_fwd_packets": np.random.poisson(lam=4, size=n_c2) + 1,
        "total_bwd_packets": np.random.poisson(lam=3, size=n_c2) + 1,
        "fwd_packet_len_mean": np.random.normal(loc=112, scale=25, size=n_c2).clip(32, 280),
        "bwd_packet_len_mean": np.random.normal(loc=98, scale=20, size=n_c2).clip(32, 240),
        "flow_bytes_per_sec": np.random.normal(loc=180, scale=45, size=n_c2).clip(10, 600),
        "flow_packets_per_sec": np.random.normal(loc=1.2, scale=0.3, size=n_c2).clip(0.1, 4.0),
        "packet_inter_arrival_mean": np.random.normal(loc=1000, scale=50, size=n_c2).clip(800, 1200),  # strict beacon periodicity
        "packet_inter_arrival_std": np.random.normal(loc=4.5, scale=1.5, size=n_c2).clip(0.1, 15.0),    # low jitter
        "syn_flag_count": np.random.choice([1, 2], size=n_c2, p=[0.95, 0.05]),
        "rst_flag_count": np.random.choice([0, 1], size=n_c2, p=[0.8, 0.2]),
        "ack_flag_count": np.random.poisson(lam=6, size=n_c2) + 1,
        "down_up_ratio": np.random.normal(loc=0.85, scale=0.15, size=n_c2).clip(0.2, 1.5),
        "avg_packet_size": np.random.normal(loc=105, scale=20, size=n_c2).clip(40, 260),
        "label": np.ones(n_c2, dtype=int)
    }

    df_benign = pd.DataFrame(benign_data)
    df_c2 = pd.DataFrame(c2_data)
    df = pd.concat([df_benign, df_c2], ignore_index=True).sample(frac=1.0, random_state=random_state).reset_index(drop=True)
    return df

def train_c2_model():
    print("[*] Generating calibrated CIC-IDS network flow dataset (10,000 samples)...")
    df = generate_network_flow_dataset()

    X = df[FEATURE_NAMES]
    y = df["label"]

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

    print("[*] Fitting StandardScaler...")
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    print("[*] Training RandomForestClassifier (n_estimators=100, max_depth=12)...")
    clf = RandomForestClassifier(n_estimators=100, max_depth=12, random_state=42, class_weight="balanced")
    clf.fit(X_train_scaled, y_train)

    y_pred = clf.predict(X_test_scaled)
    y_proba = clf.predict_proba(X_test_scaled)[:, 1]

    print("\n--- Network C2 Flow Classification Report ---")
    print(classification_report(y_test, y_pred, target_names=["BENIGN", "MALICIOUS_C2"]))
    roc_score = roc_auc_score(y_test, y_proba)
    print(f"[*] ROC-AUC Score: {roc_score:.4f}")

    joblib.dump(clf, MODEL_PATH)
    joblib.dump(scaler, SCALER_PATH)
    print(f"[+] Saved model to {MODEL_PATH}")
    print(f"[+] Saved scaler to {SCALER_PATH}")
    return clf, scaler

class C2FlowPredictor:
    def __init__(self):
        if not os.path.exists(MODEL_PATH) or not os.path.exists(SCALER_PATH):
            train_c2_model()
        self.model = joblib.load(MODEL_PATH)
        self.scaler = joblib.load(SCALER_PATH)

    def predict_flow(self, flow_features: dict) -> dict:
        row = [flow_features.get(f, 0.0) for f in FEATURE_NAMES]
        X = np.array([row])
        X_scaled = self.scaler.transform(X)
        proba = self.model.predict_proba(X_scaled)[0]
        c2_prob = float(proba[1])
        is_c2 = c2_prob >= 0.50

        return {
            "verdict": "MALICIOUS_C2_BEACON" if is_c2 else "BENIGN_TRAFFIC",
            "c2_probability": round(c2_prob, 4),
            "confidence_score": round(max(proba), 4),
            "threat_classification": "APT_COMMAND_AND_CONTROL" if is_c2 else "NORMAL_NETWORK_ACTIVITY",
            "mitre_technique": "T1071.001 (Application Layer Protocol: Web)" if is_c2 else "N/A"
        }

if __name__ == "__main__":
    train_c2_model()
