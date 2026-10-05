import csv
import re
from datetime import datetime, timezone
from typing import Generator, Dict, Any

def parse_upi_transactions(file_path: str) -> Generator[Dict[str, Any], None, None]:
    """
    Parses NPCI / UPI / Bank Statement CSV files detailing digital payment flows.
    Extracts UTR (Unique Transaction Reference), Payer VPA, Payee VPA, 
    Transaction Amount, Status, and Timestamp.
    """
    with open(file_path, "r", encoding="utf-8-sig", errors="ignore") as f:
        reader = csv.DictReader(f)
        for row in reader:
            raw_keys = {k.strip().lower(): v.strip() for k, v in row.items() if k}

            tx_time_str = (
                raw_keys.get("transaction_date") or 
                raw_keys.get("date") or 
                raw_keys.get("timestamp") or 
                raw_keys.get("tx_time") or ""
            )

            timestamp_utc = datetime.now(timezone.utc)
            if tx_time_str:
                for fmt in ("%Y-%m-%d %H:%M:%S", "%d/%m/%Y %H:%M:%S", "%d-%m-%Y %H:%M:%S", "%Y-%m-%dT%H:%M:%SZ"):
                    try:
                        timestamp_utc = datetime.strptime(tx_time_str, fmt).replace(tzinfo=timezone.utc)
                        break
                    except ValueError:
                        continue

            utr = raw_keys.get("utr") or raw_keys.get("rrn") or raw_keys.get("txn_ref") or "UNKNOWN_UTR"
            payer_vpa = raw_keys.get("payer_vpa") or raw_keys.get("from_upi") or raw_keys.get("remitter") or "UNKNOWN_REMITTER"
            payee_vpa = raw_keys.get("payee_vpa") or raw_keys.get("to_upi") or raw_keys.get("beneficiary") or "UNKNOWN_BENEFICIARY"
            amount = raw_keys.get("amount") or raw_keys.get("inr") or "0.00"
            status = raw_keys.get("status") or "SUCCESS"

            yield {
                "timestamp_utc": timestamp_utc,
                "category": "FinancialUPI",
                "actor": f"VPA:{payer_vpa}",
                "action": "UPI_TRANSFER",
                "target": f"VPA:{payee_vpa}",
                "details": {
                    "utr_rrn": utr,
                    "payer": payer_vpa,
                    "payee": payee_vpa,
                    "amount_inr": amount,
                    "status": status
                }
            }
