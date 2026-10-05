import csv
import re
from datetime import datetime, timezone
from typing import Generator, Dict, Any, List

def parse_telecom_cdr_csv(file_path: str) -> Generator[Dict[str, Any], None, None]:
    """
    Parses Call Detail Records (CDR) CSV commonly provided by Indian telecom operators
    (Airtel, Reliance Jio, Vodafone Idea, BSNL).
    Extracts Calling Number (A-Party), Called Number (B-Party), IMEI, IMSI, 
    Cell ID, First Location, and Duration.
    """
    with open(file_path, "r", encoding="utf-8-sig", errors="ignore") as f:
        reader = csv.DictReader(f)
        for row in reader:
            raw_keys = {k.strip().lower(): v.strip() for k, v in row.items() if k}
            
            call_time_str = (
                raw_keys.get("call_date_time") or 
                raw_keys.get("call_time") or 
                raw_keys.get("datetime") or 
                raw_keys.get("timestamp") or ""
            )
            
            timestamp_utc = datetime.now(timezone.utc)
            if call_time_str:
                for fmt in ("%Y-%m-%d %H:%M:%S", "%d/%m/%Y %H:%M:%S", "%d-%m-%Y %H:%M:%S", "%Y-%m-%dT%H:%M:%S"):
                    try:
                        timestamp_utc = datetime.strptime(call_time_str, fmt).replace(tzinfo=timezone.utc)
                        break
                    except ValueError:
                        continue

            a_party = raw_keys.get("calling_number") or raw_keys.get("a_party") or raw_keys.get("source") or "UNKNOWN"
            b_party = raw_keys.get("called_number") or raw_keys.get("b_party") or raw_keys.get("destination") or "UNKNOWN"
            imei = raw_keys.get("imei") or raw_keys.get("imei_number") or ""
            imsi = raw_keys.get("imsi") or raw_keys.get("imsi_number") or ""
            call_type = raw_keys.get("call_type") or raw_keys.get("type") or "VOICE_CALL"
            cell_id = raw_keys.get("first_cell_id") or raw_keys.get("cell_id") or raw_keys.get("location") or "UNKNOWN_TOWER"
            duration = raw_keys.get("duration_sec") or raw_keys.get("duration") or "0"

            yield {
                "timestamp_utc": timestamp_utc,
                "category": "TelecomCDR",
                "actor": f"MSISDN:{a_party}",
                "action": f"TELECOM_{call_type.upper()}",
                "target": f"MSISDN:{b_party}",
                "details": {
                    "calling_number": a_party,
                    "called_number": b_party,
                    "imei": imei,
                    "imsi": imsi,
                    "call_type": call_type,
                    "cell_id": cell_id,
                    "duration_seconds": duration
                }
            }
