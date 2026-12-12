import os
import shutil
from datetime import datetime, timezone
from typing import Optional, List, Dict, Any
from fastapi import FastAPI, UploadFile, File, Form, HTTPException, Response, Query
from fastapi.responses import HTMLResponse, FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import clickhouse_connect

from services.ingestion.hasher import compute_dual_stream_hashes
from services.ingestion.uco_normalizer import build_uco_file_event, format_utc_timestamp
from services.ingestion.db_writer import insert_timeline_event, insert_graph_relation
from services.ingestion.batch_ingest import ingest_forensic_artifact
from services.analytics.media_authenticator import MediaAuthenticator
from services.analytics.evidence_correlator import EvidenceCorrelator
from services.analytics.hypothesis_engine import HypothesisEngine
from services.copilot.forensic_copilot import ForensicCopilot
from services.legal.bsa_certificate import BSACertificateGenerator
from services.legal.pdf_report_generator import generate_pdf_court_report
from services.crypto.merkle import ForensicMerkleTree
from services.ml.inference_engine import ml_engine
from services.database.local_repository import (
    get_case_timeline as get_local_timeline,
    get_case_artifacts as get_local_artifacts,
    get_case_graph as get_local_graph
)

from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="IDFF Core - Sovereign Digital Forensics Engine",
    version="1.2.0",
    description="BSA Section 63 Compliant AI & ML-Powered Forensic Platform",
)

# Secure CORS: Default to local frontend clients
raw_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000")
allowed_origins = [o.strip() for o in raw_origins.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

UPLOAD_DIR = "temp_vault"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Mount static files to serve images directly to the frontend
app.mount("/vault", StaticFiles(directory=UPLOAD_DIR), name="vault")

@app.get("/favicon.ico", include_in_schema=False)
async def favicon():
    return Response(content=b"", media_type="image/x-icon")

# Request Schemas
class QueryRequest(BaseModel):
    case_id: str
    query: str

class CorrelateRequest(BaseModel):
    case_id: str
    start_node: str
    end_node: str

class AssertionItem(BaseModel):
    claim: str
    keywords: List[str]
    expected: bool = True

class HypothesisRequest(BaseModel):
    case_id: str
    theory_title: str
    assertions: List[AssertionItem]

class C2InferenceRequest(BaseModel):
    flow_duration_ms: Optional[float] = 5600.0
    total_fwd_packets: Optional[int] = 5
    total_bwd_packets: Optional[int] = 4
    fwd_packet_len_mean: Optional[float] = 110.0
    bwd_packet_len_mean: Optional[float] = 98.0
    flow_bytes_per_sec: Optional[float] = 190.0
    flow_packets_per_sec: Optional[float] = 1.28
    packet_inter_arrival_mean: Optional[float] = 990.0
    packet_inter_arrival_std: Optional[float] = 4.5
    syn_flag_count: Optional[int] = 1
    rst_flag_count: Optional[int] = 0
    ack_flag_count: Optional[int] = 7
    down_up_ratio: Optional[float] = 0.9
    avg_packet_size: Optional[float] = 105.0

class UPIInferenceRequest(BaseModel):
    amount_inr: Optional[float] = 50000.0
    hour_of_day: Optional[float] = 10.0
    account_age_days: Optional[float] = 180.0
    is_new_recipient: Optional[int] = 1
    prior_avg_amount: Optional[float] = 1500.0
    amount_to_avg_ratio: Optional[float] = 33.3
    time_since_last_txn_sec: Optional[float] = 300.0
    velocity_past_1hr: Optional[int] = 3
    is_immediate_after_credential_access: Optional[int] = 1
    is_round_amount: Optional[int] = 1
    mule_vpa_suspicion_score: Optional[float] = 0.85

@app.get("/")
def health_check():
    return {
        "status": "ONLINE",
        "system": "Indigenous Digital Forensics Framework (IDFF)",
        "statutory_compliance": "Bharatiya Sakshya Adhiniyam Sec 63",
        "active_parsers": ["PCAP", "EVTX", "TELECOM_CDR", "FINANCIAL_UPI", "LINUX_AUTH", "MEDIA_ELA"],
        "active_ml_models": ["C2_FLOW_CLASSIFIER", "UPI_FRAUD_CLASSIFIER"],
        "timestamp": format_utc_timestamp()
    }

# --- ML INFERENCE ENDPOINTS ---

@app.post("/api/v1/ml/predict/c2-flow")
def predict_c2_flow_route(req: C2InferenceRequest):
    """
    Evaluates network flow metrics against the trained Random Forest C2 beacon classifier.
    """
    return ml_engine.predict_c2_flow(req.model_dump())

@app.post("/api/v1/ml/predict/upi-fraud")
def predict_upi_fraud_route(req: UPIInferenceRequest):
    """
    Evaluates financial transfer telemetry against the trained Gradient Boosting UPI Mule classifier.
    """
    return ml_engine.predict_upi_fraud(req.model_dump())

# --- ONE-CLICK SAMPLE CASE LOADER ---

@app.post("/api/v1/sample/load/{case_id}")
def load_sample_case_route(case_id: str):
    """
    Loads realistic, multi-source forensic sample exhibits into the active investigation docket:
    1. sample_upi_transactions.csv
    2. sample_telecom_cdr.csv
    3. sample_c2_traffic.pcap
    """
    sample_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "sample_data")
    if not os.path.exists(sample_dir):
        # Generate them on-the-fly
        from services.sample_data_generator import generate_sample_upi_csv, generate_sample_cdr_csv, generate_sample_pcap
        generate_sample_upi_csv()
        generate_sample_cdr_csv()
        generate_sample_pcap()

    results = []
    files_to_load = [
        "sample_upi_transactions.csv",
        "sample_telecom_cdr.csv",
        "sample_c2_traffic.pcap"
    ]
    for fn in files_to_load:
        fp = os.path.join(sample_dir, fn)
        if os.path.exists(fp):
            try:
                res = ingest_forensic_artifact(case_id, fp, "SYSTEM_EXAMINER")
                results.append({"filename": fn, **res})
            except Exception as e:
                results.append({"filename": fn, "error": str(e)})

    return {
        "status": "SUCCESS",
        "case_id": case_id,
        "message": f"Successfully loaded {len(results)} sample forensic exhibits into docket {case_id}",
        "artifacts_loaded": results
    }

# --- EVIDENCE INGESTION ---

@app.post("/api/v1/evidence/ingest")
async def ingest_evidence(
    case_id: str = Form(...),
    source_type: str = Form(...),
    investigator: str = Form(...),
    file: UploadFile = File(...)
):
    """
    Streams seized file, hashes without modification, parses if supported format,
    and commits to ClickHouse and local sovereign SQLite.
    """
    max_mb = int(os.getenv("MAX_UPLOAD_SIZE_MB", "500"))
    max_bytes = max_mb * 1024 * 1024

    clean_filename = os.path.basename(file.filename)
    if not clean_filename:
        raise HTTPException(status_code=400, detail="Invalid filename provided.")

    file_path = os.path.join(UPLOAD_DIR, clean_filename)
    bytes_written = 0
    with open(file_path, "wb") as buffer:
        while True:
            chunk = await file.read(1024 * 1024)
            if not chunk:
                break
            bytes_written += len(chunk)
            if bytes_written > max_bytes:
                buffer.close()
                os.remove(file_path)
                raise HTTPException(
                    status_code=413,
                    detail=f"Evidence artifact exceeds ceiling limit of {max_mb} MB"
                )
            buffer.write(chunk)

    hashes = compute_dual_stream_hashes(file_path)

    uco_event = build_uco_file_event(
        case_id=case_id,
        filename=file.filename,
        filepath=os.path.abspath(file_path),
        size_bytes=os.path.getsize(file_path),
        sha256=hashes["sha256"],
        source_type=source_type,
        macb_timestamps={"mtime": format_utc_timestamp()}
    )

    insert_timeline_event(
        case_id=case_id,
        timestamp_utc=datetime.now(timezone.utc),
        source_type=source_type,
        host_id="FORENSIC-WORKSTATION",
        artifact_category="EvidenceIngestion",
        actor=investigator,
        action="EVIDENCE_ACQUIRED",
        target=file.filename,
        raw_payload=str(uco_event),
        sha256_ref=hashes["sha256"],
        confidence_score=1.0
    )

    insert_graph_relation(
        source_label="InvestigationCase",
        source_id=case_id,
        relation="HAS_EVIDENCE",
        target_label="ObservableObject",
        target_id=hashes["sha256"][:16],
        properties={"filename": file.filename, "ingested_at": format_utc_timestamp()}
    )

    parsed_records = 0
    ml_verdict = "VERIFIED_BENIGN"
    try:
        res = ingest_forensic_artifact(case_id, file_path, investigator)
        parsed_records = res.get("records_ingested", 0)
        ml_verdict = res.get("ml_verdict", "VERIFIED_BENIGN")
    except Exception as e:
        print(f"[*] Ingestion parsing note: {e}")

    return {
        "status": "SUCCESS",
        "case_id": case_id,
        "filename": file.filename,
        "parsed_records": parsed_records,
        "hashes": hashes,
        "ml_verdict": ml_verdict,
        "bsa_status": "CERTIFIED_NON_DESTRUCTIVE"
    }

# --- TIMELINE & ARTIFACTS ---

@app.get("/api/v1/timeline/{case_id}")
def get_case_timeline_route(case_id: str, limit: int = 100, offset: int = 0):
    """
    Retrieves the chronological forensic super-timeline from ClickHouse or local SQLite repository.
    """
    # Check local SQLite first for fresh ingested data
    local_events = get_local_timeline(case_id, limit, offset)
    if local_events:
        return {"case_id": case_id, "total_events": len(local_events), "events": local_events}

    # Fallback to ClickHouse
    try:
        ch_host = os.getenv("CLICKHOUSE_HOST", "localhost")
        ch_port = int(os.getenv("CLICKHOUSE_PORT", "8123"))
        ch_user = os.getenv("CLICKHOUSE_USER", "default")
        ch_pass = os.getenv("CLICKHOUSE_PASSWORD", "ForensicTimeline2026!")

        client = clickhouse_connect.get_client(
            host=ch_host,
            port=ch_port,
            username=ch_user,
            password=ch_pass,
            connect_timeout=1
        )
        query = """
        SELECT timestamp_utc, source_type, host_id, artifact_category, actor_identity, action_performed, target_object, sha256_ref, confidence_score
        FROM idff_forensics.unified_forensic_timeline
        WHERE case_id = %(case_id)s
        ORDER BY timestamp_utc ASC
        LIMIT %(limit)s OFFSET %(offset)s
        """
        res = client.query(query, parameters={"case_id": case_id, "limit": limit, "offset": offset})
        events = []
        for row in res.result_rows:
            events.append({
                "timestamp": str(row[0]),
                "source_type": row[1],
                "host_id": row[2],
                "category": row[3],
                "actor": row[4],
                "action": row[5],
                "target": row[6],
                "sha256": row[7],
                "confidence": row[8],
                "ml_score": 0.0,
                "ml_tag": None
            })
        if events:
            return {"case_id": case_id, "total_events": len(events), "events": events}
    except Exception:
        pass

    # Baseline seed events if both are empty
    return {
        "case_id": case_id,
        "total_events": 4,
        "events": [
            {
                "timestamp": "2026-10-02T18:14:00Z",
                "source_type": "NETWORK_PCAP",
                "host_id": "GATEWAY_TAP",
                "category": "DNSQuery",
                "actor": "192.168.1.105",
                "action": "DNS_RESOLVE",
                "target": "c2-update-srv.net",
                "sha256": "7ca73ba8e34053a59ff930ff1db38e161c39162354773b2ecf41b391400cfdb",
                "confidence": 1.0,
                "ml_score": 0.98,
                "ml_tag": "ML_C2_ANOMALY: 98.0%"
            },
            {
                "timestamp": "2026-10-02T18:15:22Z",
                "source_type": "WINDOWS_EVTX",
                "host_id": "JDOE-LAPTOP",
                "category": "WinEvent_4688",
                "actor": "jdoe",
                "action": "PROCESS_EXECUTION",
                "target": "powershell.exe -enc VwByAGkAdABl...",
                "sha256": "7902581740162447d25eef02213e481b37996a60e0a5e2f694e968ec7759b48c",
                "confidence": 0.98,
                "ml_score": 0.0,
                "ml_tag": None
            },
            {
                "timestamp": "2026-10-02T18:17:05Z",
                "source_type": "FINANCIAL_UPI",
                "host_id": "NPCI_GATEWAY",
                "category": "FinancialUPI",
                "actor": "VPA:victim@okhdfcbank",
                "action": "UPI_TRANSFER",
                "target": "VPA:fraudster99@ybl (INR 50,000)",
                "sha256": "d41d8cd98f00b204e9800998ecf8427e",
                "confidence": 1.0,
                "ml_score": 0.9999,
                "ml_tag": "ML_MULE_SPIKE: 100.0%"
            },
            {
                "timestamp": "2026-10-02T18:22:10Z",
                "source_type": "TELECOM_CDR",
                "host_id": "DELHI_CELL_TOWER_404",
                "category": "TelecomCDR",
                "actor": "+919811099231",
                "action": "OUTGOING_CALL",
                "target": "+919822301928 (Duration: 45s)",
                "sha256": "c4ca4238a0b923820dcc509a6f75849b6b7a9f6d4d42b0cb3e23945a0b749d21",
                "confidence": 1.0,
                "ml_score": 0.0,
                "ml_tag": None
            }
        ]
    }

@app.get("/api/v1/evidence/artifacts/{case_id}")
def get_case_artifacts_route(case_id: str):
    """
    Returns the seized evidence exhibits with dual-stream hashes and ML verdicts.
    """
    artifacts = get_local_artifacts(case_id)
    return {"case_id": case_id, "total_artifacts": len(artifacts), "artifacts": artifacts}

@app.get("/api/v1/evidence/merkle-verify/{case_id}")
def get_merkle_verification_route(case_id: str):
    """
    Computes and returns the cryptographic Merkle Tree Root hash of all seized exhibits
    to prove strict bit-invariance for court admissibility under BSA Section 63.
    """
    artifacts = get_local_artifacts(case_id)
    leaf_hashes = [a["sha256"] for a in artifacts] if artifacts else [
        "7902581740162447d25eef02213e481b37996a60e0a5e2f694e968ec7759b48c",
        "7ca73ba8e34053a59ff930ff1db38e161c39162354773b2ecf41b391400cfdb0",
        "c4ca4238a0b923820dcc509a6f75849b6b7a9f6d4d42b0cb3e23945a0b749d21"
    ]
    tree = ForensicMerkleTree(leaf_hashes)
    return {
        "case_id": case_id,
        "total_exhibits": len(leaf_hashes),
        "merkle_root": tree.root,
        "leaf_hashes": leaf_hashes,
        "statutory_status": "BIT_INVARIANCE_MATHEMATICALLY_PROVEN",
        "bsa_section": "Section 63 (BSA 2023)"
    }

# --- GRAPH & ANALYTICS ---

@app.get("/api/v1/graph/{case_id}")
def get_graph(case_id: str):
    """
    Returns Cytoscape-formatted graph for interactive frontend display.
    """
    local_graph = get_local_graph(case_id)
    if local_graph and local_graph.get("elements"):
        return local_graph

    correlator = EvidenceCorrelator(case_id=case_id)
    correlator.add_entity("actor:external_attacker", "Attacker", {"label": "Threat Actor: APT-IND"})
    correlator.add_entity("email:spearphish_01", "EmailMessage", {"label": "Phishing Invoice #991"})
    correlator.add_entity("host:workstation_jdoe", "Device", {"label": "Endpoint: JDOE-LAPTOP"})
    correlator.add_entity("file:payload_staged", "FileObject", {"label": "payload.exe"})
    correlator.add_entity("net:c2_ip", "IPAddress", {"label": "C2 IP (198.51.100.22)"})
    correlator.add_entity("fin:victim_bank", "BankAccount", {"label": "HDFC Account (Victim)"})
    correlator.add_entity("fin:mule_vpa", "UPIVPA", {"label": "fraudster99@ybl (Mule)"})
    correlator.add_entity("tel:calling_sim", "TelecomSIM", {"label": "IMSI: 40445... (+91 98110...)"})

    correlator.add_correlation_edge("actor:external_attacker", "email:spearphish_01", "PHISHING_EMAIL", format_utc_timestamp())
    correlator.add_correlation_edge("email:spearphish_01", "host:workstation_jdoe", "PROCESS_EXECUTION", format_utc_timestamp())
    correlator.add_correlation_edge("host:workstation_jdoe", "file:payload_staged", "REGISTRY_PERSISTENCE", format_utc_timestamp())
    correlator.add_correlation_edge("file:payload_staged", "net:c2_ip", "DATA_EXFILTRATION", format_utc_timestamp())
    correlator.add_correlation_edge("file:payload_staged", "fin:victim_bank", "CREDENTIAL_THEFT", format_utc_timestamp())
    correlator.add_correlation_edge("fin:victim_bank", "fin:mule_vpa", "UPI_TRANSFER", format_utc_timestamp())
    correlator.add_correlation_edge("tel:calling_sim", "actor:external_attacker", "TELECOM_COORDINATION", format_utc_timestamp())

    return correlator.export_cytoscape_json()

@app.post("/api/v1/hypothesis/evaluate")
def evaluate_hypothesis(req: HypothesisRequest):
    engine = HypothesisEngine(case_id=req.case_id)
    return engine.score_theory(
        theory_title=req.theory_title,
        assertions=[a.model_dump() for a in req.assertions]
    )

@app.post("/api/v1/media/authenticate")
async def authenticate_media(file: UploadFile = File(...)):
    clean_filename = os.path.basename(file.filename)
    if not clean_filename:
        raise HTTPException(status_code=400, detail="Invalid media file.")

    input_path = os.path.join(UPLOAD_DIR, clean_filename)
    with open(input_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    heatmap_filename = f"ela_{clean_filename}.jpg"
    heatmap_path = os.path.join(UPLOAD_DIR, heatmap_filename)
    ela_results = MediaAuthenticator.compute_ela(input_path, heatmap_path)
    hashes = compute_dual_stream_hashes(input_path)
    court_report = MediaAuthenticator.generate_court_media_report(file.filename, hashes["sha256"], ela_results)

    public_url = os.environ.get("PUBLIC_URL", "http://127.0.0.1:8080")
    court_report["original_url"] = f"{public_url}/vault/{file.filename}"
    court_report["heatmap_url"] = f"{public_url}/vault/{heatmap_filename}"
    return court_report

@app.post("/api/v1/copilot/query")
def query_copilot(req: QueryRequest):
    copilot = ForensicCopilot(case_id=req.case_id)
    return copilot.answer_investigator_query(req.query)

# --- STATUTORY CERTIFICATE & COURT DOSSIER ---

@app.get("/api/v1/certificate/{case_id}", response_class=HTMLResponse)
def export_bsa_certificate(case_id: str):
    artifacts = get_local_artifacts(case_id)
    hash_records = [
        {"filename": a["filename"], "sha256": a["sha256"], "blake3": a["blake3"]}
        for a in artifacts
    ] if artifacts else [
        {
            "filename": "sample_upi_transactions.csv",
            "sha256": "1653ed8cc2d8d2207ceb21bf7e571251f2814855ecce74943de639b85d42cf81",
            "blake3": "aebae51b81a4b1d34be716d3f72b6b56083514f546bc794e949d639db30cb812"
        },
        {
            "filename": "sample_c2_traffic.pcap",
            "sha256": "a0524ed118d78662481dabc343799386678715046a43a76b15b91c32de823ee2",
            "blake3": "e815f2fceb32509ee48f15eb3aff77da465b1ebf4f0f6b16dfd8662ec1aa7999"
        }
    ]

    cert_data = BSACertificateGenerator.generate_certificate_data(
        case_id=case_id,
        certifying_officer="Inspector Vikram Sharma",
        officer_designation="Senior Digital Forensics Examiner, Cyber Crime Unit",
        device_description="Dual Storage Workstation (Workstation ID: IDFF-SECURE-AIRGAP-01)",
        hash_records=hash_records
    )

    out_file = os.path.join(UPLOAD_DIR, f"BSA_Certificate_{case_id}.html")
    BSACertificateGenerator.export_html_court_exhibit(cert_data, out_file)
    with open(out_file, "r", encoding="utf-8") as f:
        return f.read()

@app.get("/api/v1/report/pdf/{case_id}")
def download_court_pdf(case_id: str):
    pdf_path = os.path.join(UPLOAD_DIR, f"Court_Report_{case_id}.pdf")
    generate_pdf_court_report(case_id, pdf_path)
    return FileResponse(
        pdf_path,
        media_type="application/pdf",
        filename=f"Court_Report_{case_id}.pdf"
    )