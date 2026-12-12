import sqlite3
import os
import json
from datetime import datetime, timezone
from typing import List, Dict, Any, Optional

DB_DIR = "temp_vault"
os.makedirs(DB_DIR, exist_ok=True)
DB_PATH = os.path.join(DB_DIR, "idff_local.db")

def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_local_db():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS timeline_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        case_id TEXT NOT NULL,
        timestamp_utc TEXT NOT NULL,
        source_type TEXT NOT NULL,
        host_id TEXT NOT NULL,
        artifact_category TEXT NOT NULL,
        actor_identity TEXT NOT NULL,
        action_performed TEXT NOT NULL,
        target_object TEXT NOT NULL,
        raw_payload TEXT,
        sha256_ref TEXT NOT NULL,
        confidence_score REAL DEFAULT 1.0,
        ml_score REAL DEFAULT 0.0,
        ml_tag TEXT DEFAULT NULL
    )
    """)
    
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS graph_nodes (
        id TEXT PRIMARY KEY,
        label TEXT NOT NULL,
        type TEXT NOT NULL,
        properties TEXT,
        risk_score REAL DEFAULT 0.0
    )
    """)
    
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS graph_edges (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        source_id TEXT NOT NULL,
        target_id TEXT NOT NULL,
        relation TEXT NOT NULL,
        timestamp_utc TEXT,
        properties TEXT
    )
    """)
    
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS evidence_artifacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        case_id TEXT NOT NULL,
        filename TEXT NOT NULL,
        source_type TEXT NOT NULL,
        investigator TEXT NOT NULL,
        sha256 TEXT NOT NULL,
        blake3 TEXT NOT NULL,
        size_bytes INTEGER NOT NULL,
        ingested_at TEXT NOT NULL,
        ml_verdict TEXT
    )
    """)
    
    conn.commit()
    conn.close()

# Initialize immediately on module load
init_local_db()

def insert_local_timeline_event(
    case_id: str,
    timestamp_utc: str,
    source_type: str,
    host_id: str,
    artifact_category: str,
    actor: str,
    action: str,
    target: str,
    raw_payload: str,
    sha256_ref: str,
    confidence_score: float = 1.0,
    ml_score: float = 0.0,
    ml_tag: Optional[str] = None
):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
    INSERT INTO timeline_events (
        case_id, timestamp_utc, source_type, host_id, artifact_category,
        actor_identity, action_performed, target_object, raw_payload,
        sha256_ref, confidence_score, ml_score, ml_tag
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        case_id, timestamp_utc, source_type, host_id, artifact_category,
        actor, action, target, raw_payload, sha256_ref, confidence_score,
        ml_score, ml_tag
    ))
    conn.commit()
    conn.close()

def insert_local_graph_relation(
    source_label: str,
    source_id: str,
    relation: str,
    target_label: str,
    target_id: str,
    properties: dict = None,
    risk_score: float = 0.0
):
    conn = get_connection()
    cursor = conn.cursor()
    
    props_json = json.dumps(properties or {})
    cursor.execute("""
    INSERT INTO graph_nodes (id, label, type, properties, risk_score)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
        label=excluded.label,
        type=excluded.type,
        risk_score=MAX(graph_nodes.risk_score, excluded.risk_score)
    """, (source_id, properties.get("label", source_id) if properties else source_id, source_label, props_json, risk_score))
    
    cursor.execute("""
    INSERT INTO graph_nodes (id, label, type, properties, risk_score)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
        label=excluded.label,
        type=excluded.type,
        risk_score=MAX(graph_nodes.risk_score, excluded.risk_score)
    """, (target_id, target_id, target_label, props_json, risk_score))
    
    cursor.execute("""
    INSERT INTO graph_edges (source_id, target_id, relation, timestamp_utc, properties)
    VALUES (?, ?, ?, ?, ?)
    """, (source_id, target_id, relation, datetime.now(timezone.utc).isoformat(), props_json))
    
    conn.commit()
    conn.close()

def insert_local_evidence_artifact(
    case_id: str,
    filename: str,
    source_type: str,
    investigator: str,
    sha256: str,
    blake3: str,
    size_bytes: int,
    ml_verdict: Optional[str] = None
):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
    INSERT INTO evidence_artifacts (
        case_id, filename, source_type, investigator,
        sha256, blake3, size_bytes, ingested_at, ml_verdict
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        case_id, filename, source_type, investigator,
        sha256, blake3, size_bytes, datetime.now(timezone.utc).isoformat(), ml_verdict
    ))
    conn.commit()
    conn.close()

def get_case_timeline(case_id: str, limit: int = 200, offset: int = 0) -> List[Dict[str, Any]]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
    SELECT timestamp_utc, source_type, host_id, artifact_category,
           actor_identity, action_performed, target_object, sha256_ref,
           confidence_score, ml_score, ml_tag
    FROM timeline_events
    WHERE case_id = ?
    ORDER BY timestamp_utc ASC
    LIMIT ? OFFSET ?
    """, (case_id, limit, offset))
    rows = cursor.fetchall()
    conn.close()
    
    events = []
    for r in rows:
        events.append({
            "timestamp": r["timestamp_utc"],
            "source_type": r["source_type"],
            "host_id": r["host_id"],
            "category": r["artifact_category"],
            "actor": r["actor_identity"],
            "action": r["action_performed"],
            "target": r["target_object"],
            "sha256": r["sha256_ref"],
            "confidence": r["confidence_score"],
            "ml_score": r["ml_score"],
            "ml_tag": r["ml_tag"]
        })
    return events

def get_case_artifacts(case_id: str) -> List[Dict[str, Any]]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
    SELECT filename, source_type, investigator, sha256, blake3, size_bytes, ingested_at, ml_verdict
    FROM evidence_artifacts
    WHERE case_id = ?
    ORDER BY id ASC
    """, (case_id,))
    rows = cursor.fetchall()
    conn.close()
    return [dict(r) for r in rows]

def get_case_graph(case_id: str = None) -> Dict[str, Any]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT id, label, type, properties, risk_score FROM graph_nodes")
    nodes_rows = cursor.fetchall()
    
    cursor.execute("SELECT source_id, target_id, relation, timestamp_utc, properties FROM graph_edges")
    edges_rows = cursor.fetchall()
    conn.close()
    
    elements = []
    for n in nodes_rows:
        elements.append({
            "data": {
                "id": n["id"],
                "label": n["label"],
                "type": n["type"],
                "risk_score": n["risk_score"]
            }
        })
        
    for idx, e in enumerate(edges_rows):
        elements.append({
            "data": {
                "id": f"edge_{idx}",
                "source": e["source_id"],
                "target": e["target_id"],
                "label": e["relation"]
            }
        })
        
    return {"elements": elements}
