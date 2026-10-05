from datetime import datetime, timezone, timedelta
from services.ingestion.db_writer import insert_timeline_event, insert_graph_relation
from services.ingestion.uco_normalizer import format_utc_timestamp

case_id = "CR-CYBER-2026-001"
base_time = datetime.now(timezone.utc) - timedelta(hours=2)

demo_events = [
    {
        "offset_mins": 0,
        "source_type": "THREAT_INTEL",
        "host_id": "SIEM_COLLECTOR",
        "category": "AdversaryProfile",
        "actor": "APT-IND",
        "action": "CAMPAIGN_DETECTED",
        "target": "State Forensic Infrastructure",
        "raw_payload": "{\"threat_actor\": \"APT-IND\", \"attributed_group\": \"State-Sponsored Cyber Espionage\"}",
        "sha256_ref": "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9"
    },
    {
        "offset_mins": 12,
        "source_type": "TELECOM_CDR",
        "host_id": "DELHI-TOWER-4412",
        "category": "TelecomCDR",
        "actor": "MSISDN:+919811022334",
        "action": "TELECOM_VOICE_CALL",
        "target": "MSISDN:+919877099881 (Duration: 180s)",
        "raw_payload": "{\"calling\": \"+919811022334\", \"called\": \"+919877099881\", \"cell_id\": \"DELHI-TOWER-4412\", \"imei\": \"865432098765432\"}",
        "sha256_ref": "c4ca4238a0b923820dcc509a6f75849b6b7a9f6d4d42b0cb3e23945a0b749d21"
    },
    {
        "offset_mins": 25,
        "source_type": "MAIL_GATEWAY",
        "host_id": "EXCHANGE-01",
        "category": "PhishingArtifact",
        "actor": "external_attacker@spoofed.in",
        "action": "DELIVERED_INVOICE",
        "target": "Phishing Invoice #991",
        "raw_payload": "{\"subject\": \"Urgent: Phishing Invoice #991\", \"attachment\": \"invoice.pdf.iso\"}",
        "sha256_ref": "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a"
    },
    {
        "offset_mins": 28,
        "source_type": "WINDOWS_EVTX",
        "host_id": "JDOE-LAPTOP",
        "category": "WinEvent_4688",
        "actor": "jdoe",
        "action": "PROCESS_EXECUTION",
        "target": "powershell.exe -enc VwByAGkAdABl...",
        "raw_payload": "{\"EventID\": 4688, \"CommandLine\": \"powershell.exe -enc VwByAGkAdABl...\", \"SubjectUserName\": \"jdoe\"}",
        "sha256_ref": "7902581740162447d25eef02213e481b37996a60e0a5e2f694e968ec7759b48c"
    },
    {
        "offset_mins": 31,
        "source_type": "FORENSIC_IMAGE",
        "host_id": "JDOE-LAPTOP",
        "category": "FileSystem",
        "actor": "powershell.exe",
        "action": "STAGED_PAYLOAD",
        "target": "payload.exe",
        "raw_payload": "{\"path\": \"C:\\\\Users\\\\Public\\\\payload.exe\", \"size\": 48128, \"ent_score\": 7.84}",
        "sha256_ref": "ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d"
    },
    {
        "offset_mins": 35,
        "source_type": "NETWORK_PCAP",
        "host_id": "NETWORK_TAP",
        "category": "NetworkTraffic",
        "actor": "192.168.1.105",
        "action": "C2_SESSION_INIT",
        "target": "198.51.100.22",
        "raw_payload": "{\"src\": \"192.168.1.105\", \"dst\": \"198.51.100.22:443\", \"protocol\": \"HTTPS/TLS1.3\"}",
        "sha256_ref": "7ca73ba8e34053a59ff930ff1db38e161c39162354773b2ecf41b391400cfdb0"
    },
    {
        "offset_mins": 42,
        "source_type": "FINANCIAL_UPI",
        "host_id": "NPCI_GATEWAY",
        "category": "FinancialUPI",
        "actor": "VPA:victim@okhdfcbank",
        "action": "UPI_TRANSFER",
        "target": "VPA:fraudster99@ybl (INR 50,000)",
        "raw_payload": "{\"utr\": \"UPI42991028341\", \"payer\": \"victim@okhdfcbank\", \"payee\": \"fraudster99@ybl\", \"amount\": \"50000.00\"}",
        "sha256_ref": "d41d8cd98f00b204e9800998ecf8427e0123456789abcdef0123456789abcdef"
    },
    {
        "offset_mins": 55,
        "source_type": "LINUX_AUTH",
        "host_id": "BACKUP-SRV",
        "category": "PrivilegeEscalation",
        "actor": "User:deploy_user",
        "action": "SUDO_EXEC",
        "target": "User:root (/bin/rm -rf /var/log/audit)",
        "raw_payload": "{\"command\": \"/bin/rm -rf /var/log/audit\", \"invoked_by\": \"deploy_user\", \"effective\": \"root\"}",
        "sha256_ref": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
    }
]

print(f"[*] Seeding multi-source timeline into ClickHouse for case {case_id}...")
for ev in demo_events:
    event_time = base_time + timedelta(minutes=ev["offset_mins"])
    insert_timeline_event(
        case_id=case_id,
        timestamp_utc=event_time,
        source_type=ev["source_type"],
        host_id=ev["host_id"],
        artifact_category=ev["category"],
        actor=ev["actor"],
        action=ev["action"],
        target=ev["target"],
        raw_payload=ev["raw_payload"],
        sha256_ref=ev["sha256_ref"],
        confidence_score=1.0
    )

print(f"[SUCCESS] Seeded {len(demo_events)} multi-source forensic events spanning Threat Intel, CDR, Email, EVTX, PCAP, UPI, and Linux Auth!")