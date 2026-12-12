"""
Sample Evidence Generator for IDFF (Indigenous Digital Forensics Framework)
Creates realistic test exhibits for instant one-click demonstration:
1. sample_upi_transactions.csv - NPCI UPI transfer log containing victim -> mule transfer
2. sample_telecom_cdr.csv - Cellular call detail record containing suspect SIM coordination
3. sample_c2_traffic.pcap - Network capture with periodic beacons
"""
import os
import csv
from datetime import datetime, timezone, timedelta
from scapy.all import Ether, IP, TCP, wrpcap

SAMPLE_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "sample_data")
os.makedirs(SAMPLE_DIR, exist_ok=True)

def generate_sample_upi_csv(filename: str = "sample_upi_transactions.csv") -> str:
    path = os.path.join(SAMPLE_DIR, filename)
    now = datetime(2026, 10, 2, 18, 10, 0, tzinfo=timezone.utc)
    
    rows = [
        # Normal routine transactions
        {"transaction_date": (now - timedelta(minutes=45)).strftime("%Y-%m-%d %H:%M:%S"),
         "utr": "UTR99281001", "payer_vpa": "victim@okhdfcbank", "payee_vpa": "swiggy@icici", "amount": "450.00", "status": "SUCCESS"},
        {"transaction_date": (now - timedelta(minutes=20)).strftime("%Y-%m-%d %H:%M:%S"),
         "utr": "UTR99281002", "payer_vpa": "victim@okhdfcbank", "payee_vpa": "mother_dairy@paytm", "amount": "120.00", "status": "SUCCESS"},
        # Anomalous high-velocity mule exfiltration transfer right after compromise
        {"transaction_date": (now + timedelta(minutes=7, seconds=5)).strftime("%Y-%m-%d %H:%M:%S"),
         "utr": "UTR99289943", "payer_vpa": "victim@okhdfcbank", "payee_vpa": "fraudster99@ybl", "amount": "50000.00", "status": "SUCCESS"},
        {"transaction_date": (now + timedelta(minutes=8, seconds=12)).strftime("%Y-%m-%d %H:%M:%S"),
         "utr": "UTR99289944", "payer_vpa": "victim@okhdfcbank", "payee_vpa": "fraudster99@ybl", "amount": "45000.00", "status": "SUCCESS"}
    ]
    
    with open(path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=["transaction_date", "utr", "payer_vpa", "payee_vpa", "amount", "status"])
        writer.writeheader()
        writer.writerows(rows)
    return path

def generate_sample_cdr_csv(filename: str = "sample_telecom_cdr.csv") -> str:
    path = os.path.join(SAMPLE_DIR, filename)
    now = datetime(2026, 10, 2, 18, 5, 0, tzinfo=timezone.utc)
    
    rows = [
        {"timestamp": (now - timedelta(minutes=10)).strftime("%Y-%m-%d %H:%M:%S"),
         "calling_party": "+919811099231", "called_party": "+919822301928", "cell_tower_id": "DEL-NCR-CELL-881", "call_duration_sec": "45"},
        {"timestamp": now.strftime("%Y-%m-%d %H:%M:%S"),
         "calling_party": "+919811099231", "called_party": "+919899124578", "cell_tower_id": "DEL-NCR-CELL-881", "call_duration_sec": "180"},
        {"timestamp": (now + timedelta(minutes=15)).strftime("%Y-%m-%d %H:%M:%S"),
         "calling_party": "+919899124578", "called_party": "+919811099231", "cell_tower_id": "NOIDA-SEC62-CELL-104", "call_duration_sec": "32"}
    ]
    
    with open(path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=["timestamp", "calling_party", "called_party", "cell_tower_id", "call_duration_sec"])
        writer.writeheader()
        writer.writerows(rows)
    return path

def generate_sample_pcap(filename: str = "sample_c2_traffic.pcap") -> str:
    path = os.path.join(SAMPLE_DIR, filename)
    packets = []
    base_time = datetime(2026, 10, 2, 18, 14, 0, tzinfo=timezone.utc).timestamp()
    
    src_ip = "192.168.1.105"
    dst_ip = "198.51.100.22" # Simulated C2 IP
    
    # Generate 10 periodic beacon packets (approx every 10 seconds with low jitter)
    for i in range(10):
        t = base_time + (i * 9.98) # Low jitter
        pkt = Ether() / IP(src=src_ip, dst=dst_ip) / TCP(sport=49152 + i, dport=443, flags="PA") / b"HEARTBEAT_ACK_BEACON_IDFF_TEST"
        pkt.time = t
        packets.append(pkt)
        
    wrpcap(path, packets)
    return path

if __name__ == "__main__":
    p1 = generate_sample_upi_csv()
    p2 = generate_sample_cdr_csv()
    p3 = generate_sample_pcap()
    print(f"Generated realistic sample exhibits in {SAMPLE_DIR}:")
    print(f" - {p1}")
    print(f" - {p2}")
    print(f" - {p3}")
