import os
from datetime import datetime, timezone
from services.ingestion.hasher import compute_dual_stream_hashes
from services.ingestion.db_writer import insert_timeline_event, insert_graph_relation
from services.ingestion.parsers.evtx_parser import parse_evtx_records
from services.ingestion.parsers.pcap_parser import parse_pcap_packets
from services.ingestion.parsers.cdr_parser import parse_telecom_cdr_csv
from services.ingestion.parsers.upi_parser import parse_upi_transactions
from services.ingestion.parsers.syslog_parser import parse_syslog_or_auth

def ingest_forensic_artifact(case_id: str, file_path: str, investigator: str = "EXAMINER_01"):
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"Artifact {file_path} not found.")

    print(f"[*] Hashing artifact bit-stream: {file_path}")
    hashes = compute_dual_stream_hashes(file_path)
    print(f"    SHA-256: {hashes['sha256']}")
    print(f"    BLAKE3:  {hashes['blake3']}")

    filename = os.path.basename(file_path).lower()
    records_ingested = 0

    if filename.endswith(".pcap") or filename.endswith(".cap"):
        print("[*] Detected Network Capture. Running PCAP parser...")
        for rec in parse_pcap_packets(file_path):
            insert_timeline_event(
                case_id=case_id,
                timestamp_utc=rec["timestamp_utc"],
                source_type="NETWORK_PCAP",
                host_id="NETWORK_TAP",
                artifact_category=rec["category"],
                actor=rec["actor"],
                action=rec["action"],
                target=rec["target"],
                raw_payload=str(rec["details"]),
                sha256_ref=hashes["sha256"]
            )
            insert_graph_relation(
                source_label="NetworkEndpoint",
                source_id=rec["actor"],
                relation=rec["action"],
                target_label="NetworkEndpoint",
                target_id=rec["target"]
            )
            records_ingested += 1

    elif filename.endswith(".evtx"):
        print("[*] Detected Windows Event Log. Running EVTX parser...")
        for rec in parse_evtx_records(file_path):
            event_id = rec["event_id"]
            target = rec["data"].get("TargetUserName") or rec["data"].get("SubjectUserName") or f"EventID_{event_id}"
            actor = rec["data"].get("SubjectUserName") or rec["host_id"]

            insert_timeline_event(
                case_id=case_id,
                timestamp_utc=rec["timestamp_utc"],
                source_type="WINDOWS_EVTX",
                host_id=rec["host_id"],
                artifact_category=f"WinEvent_{event_id}",
                actor=actor,
                action=f"EVENT_LOG_{event_id}",
                target=target,
                raw_payload=rec["raw_xml"],
                sha256_ref=hashes["sha256"]
            )
            insert_graph_relation(
                source_label="Host",
                source_id=rec["host_id"],
                relation="RECORDED_EVENT",
                target_label="SecurityEvent",
                target_id=f"{rec['host_id']}_{event_id}_{rec['timestamp_utc'].timestamp()}"
            )
            records_ingested += 1

    elif "cdr" in filename or "telecom" in filename or filename.endswith(".cdr.csv"):
        print("[*] Detected Telecom CDR. Running CDR parser...")
        for rec in parse_telecom_cdr_csv(file_path):
            insert_timeline_event(
                case_id=case_id,
                timestamp_utc=rec["timestamp_utc"],
                source_type="TELECOM_CDR",
                host_id=rec["details"].get("cell_id", "TOWER_NODE"),
                artifact_category="TelecomCDR",
                actor=rec["actor"],
                action=rec["action"],
                target=rec["target"],
                raw_payload=str(rec["details"]),
                sha256_ref=hashes["sha256"]
            )
            insert_graph_relation(
                source_label="TelecomSubscriber",
                source_id=rec["actor"],
                relation=rec["action"],
                target_label="TelecomSubscriber",
                target_id=rec["target"],
                properties={"cell_id": rec["details"].get("cell_id"), "imei": rec["details"].get("imei")}
            )
            records_ingested += 1

    elif "upi" in filename or "bank" in filename or "statement" in filename or filename.endswith(".upi.csv"):
        print("[*] Detected Financial/UPI Record. Running UPI parser...")
        for rec in parse_upi_transactions(file_path):
            insert_timeline_event(
                case_id=case_id,
                timestamp_utc=rec["timestamp_utc"],
                source_type="FINANCIAL_UPI",
                host_id="NPCI_GATEWAY",
                artifact_category="FinancialUPI",
                actor=rec["actor"],
                action=rec["action"],
                target=rec["target"],
                raw_payload=str(rec["details"]),
                sha256_ref=hashes["sha256"]
            )
            insert_graph_relation(
                source_label="BankAccount",
                source_id=rec["actor"],
                relation="TRANSFERRED_INR",
                target_label="BankAccount",
                target_id=rec["target"],
                properties={"amount": rec["details"].get("amount_inr"), "utr": rec["details"].get("utr_rrn")}
            )
            records_ingested += 1

    elif filename.endswith(".log") or "auth" in filename or "syslog" in filename:
        print("[*] Detected Linux System/Auth Log. Running Syslog parser...")
        for rec in parse_syslog_or_auth(file_path):
            insert_timeline_event(
                case_id=case_id,
                timestamp_utc=rec["timestamp_utc"],
                source_type="LINUX_AUTH",
                host_id="SERVER_NODE",
                artifact_category=rec["category"],
                actor=rec["actor"],
                action=rec["action"],
                target=rec["target"],
                raw_payload=str(rec["details"]),
                sha256_ref=hashes["sha256"]
            )
            insert_graph_relation(
                source_label="Principal",
                source_id=rec["actor"],
                relation=rec["action"],
                target_label="TargetResource",
                target_id=rec["target"]
            )
            records_ingested += 1

    print(f"[+] Successfully ingested {records_ingested} records into ClickHouse & Neo4j.")
    return {"records": records_ingested, "hashes": hashes}