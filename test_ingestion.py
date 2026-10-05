import os
from datetime import datetime, timezone
from services.ingestion.hasher import compute_dual_stream_hashes
from services.ingestion.uco_normalizer import build_uco_file_event, format_utc_timestamp
from services.ingestion.db_writer import insert_timeline_event, insert_graph_relation

def run_ingestion_test():
    print("=== Testing Section 2: Ingestion & Normalization Engine ===")

    # 1. Create a dummy forensic artifact
    sample_file = "test_exhibit_01.raw"
    with open(sample_file, "wb") as f:
        f.write(b"SAMPLE FORENSIC BIT-STREAM ARTIFACT DATA")

    # 2. Compute non-destructive dual hash
    print("[*] 1. Computing dual cryptographic hashes...")
    hashes = compute_dual_stream_hashes(sample_file)
    print(f"    SHA-256: {hashes['sha256']}")
    print(f"    BLAKE3:  {hashes['blake3']}")

    # 3. Create CASE / UCO representation
    print("[*] 2. Generating CASE/UCO 2.0 JSON-LD Facet...")
    case_event = build_uco_file_event(
        case_id="CR-CYBER-2026-001",
        filename=sample_file,
        filepath=os.path.abspath(sample_file),
        size_bytes=os.path.getsize(sample_file),
        sha256=hashes["sha256"],
        source_type="DISK_IMAGE",
        macb_timestamps={"mtime": format_utc_timestamp()}
    )
    print("    [+] UCO Object Generated successfully.")

    # 4. Ingest into ClickHouse super-timeline
    print("[*] 3. Streaming event into ClickHouse super-timeline...")
    now = datetime.now(timezone.utc)
    insert_timeline_event(
        case_id="CR-CYBER-2026-001",
        timestamp_utc=now,
        source_type="DISK_IMAGE",
        host_id="WORKSTATION-SEC-01",
        artifact_category="FileAction",
        actor="INVESTIGATOR_ADMIN",
        action="EVIDENCE_INGESTED",
        target=sample_file,
        raw_payload=str(case_event),
        sha256_ref=hashes["sha256"],
        confidence_score=1.0
    )
    print("    [+] Inserted row into ClickHouse.")

    # 5. Ingest into Neo4j Knowledge Graph
    print("[*] 4. Linking entities in Neo4j Knowledge Graph...")
    insert_graph_relation(
        source_label="InvestigationCase",
        source_id="CR-CYBER-2026-001",
        relation="HAS_EVIDENCE",
        target_label="ObservableObject",
        target_id=hashes["sha256"][:16],
        properties={"ingested_at": format_utc_timestamp()}
    )
    print("    [+] Created edge in Neo4j.")

    # Clean up dummy exhibit file
    if os.path.exists(sample_file):
        os.remove(sample_file)

    print("\n[SUCCESS] Section 2 Ingestion pipeline tested end-to-end!")

if __name__ == "__main__":
    run_ingestion_test()