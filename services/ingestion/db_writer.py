from datetime import datetime, timezone
import os
from dotenv import load_dotenv

from services.database.local_repository import (
    insert_local_timeline_event,
    insert_local_graph_relation
)

load_dotenv()

CLICKHOUSE_HOST = os.getenv("CLICKHOUSE_HOST", "localhost")
CLICKHOUSE_PORT = int(os.getenv("CLICKHOUSE_PORT", "8123"))
CLICKHOUSE_USER = os.getenv("CLICKHOUSE_USER", "default")
CLICKHOUSE_PASS = os.getenv("CLICKHOUSE_PASSWORD", "ForensicTimeline2026!")

NEO4J_URI = os.getenv("NEO4J_URI", "bolt://localhost:7687")
NEO4J_USER = os.getenv("NEO4J_USER", "neo4j")
NEO4J_PASS = os.getenv("NEO4J_PASSWORD", "ForensicGraph2026!")

def insert_timeline_event(
    case_id: str,
    timestamp_utc: datetime,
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
    ml_tag: str = None
):
    """
    Writes an event row into ClickHouse if accessible, and always mirrors
    into the robust local SQLite repository for zero-downtime forensic analysis.
    """
    # 1. Always record into local sovereign SQLite store
    time_str = timestamp_utc.isoformat() if isinstance(timestamp_utc, datetime) else str(timestamp_utc)
    try:
        insert_local_timeline_event(
            case_id=case_id,
            timestamp_utc=time_str,
            source_type=source_type,
            host_id=host_id,
            artifact_category=artifact_category,
            actor=actor,
            action=action,
            target=target,
            raw_payload=raw_payload,
            sha256_ref=sha256_ref,
            confidence_score=confidence_score,
            ml_score=ml_score,
            ml_tag=ml_tag
        )
    except Exception as e:
        print(f"[!] Warning writing to local SQLite timeline: {e}")

    # 2. Opportunistic write to ClickHouse cluster if running
    try:
        import clickhouse_connect
        client = clickhouse_connect.get_client(
            host=CLICKHOUSE_HOST,
            port=CLICKHOUSE_PORT,
            username=CLICKHOUSE_USER,
            password=CLICKHOUSE_PASS,
            connect_timeout=2
        )
        data = [[
            case_id,
            timestamp_utc,
            source_type,
            host_id,
            artifact_category,
            actor,
            action,
            target,
            raw_payload,
            sha256_ref,
            confidence_score
        ]]
        client.insert(
            database="idff_forensics",
            table="unified_forensic_timeline",
            data=data,
            column_names=[
                "case_id", "timestamp_utc", "source_type", "host_id",
                "artifact_category", "actor_identity", "action_performed",
                "target_object", "raw_payload", "sha256_ref", "confidence_score"
            ]
        )
    except Exception:
        # ClickHouse is optional / air-gap fallback
        pass

def insert_graph_relation(
    source_label: str,
    source_id: str,
    relation: str,
    target_label: str,
    target_id: str,
    properties: dict = None,
    risk_score: float = 0.0
):
    """
    Creates entities and edges in the local knowledge graph and Neo4j if available.
    """
    # 1. Always record in local sovereign store
    try:
        insert_local_graph_relation(
            source_label=source_label,
            source_id=source_id,
            relation=relation,
            target_label=target_label,
            target_id=target_id,
            properties=properties,
            risk_score=risk_score
        )
    except Exception as e:
        print(f"[!] Warning writing to local SQLite graph: {e}")

    # 2. Opportunistic write to Neo4j
    try:
        from neo4j import GraphDatabase
        driver = GraphDatabase.driver(NEO4J_URI, auth=(NEO4J_USER, NEO4J_PASS), connection_timeout=2)
        props_cypher = ""
        if properties:
            props_cypher = "{" + ", ".join([f"{k}: ${k}" for k in properties.keys()]) + "}"

        query = f"""
        MERGE (s:{source_label} {{id: $source_id}})
        MERGE (t:{target_label} {{id: $target_id}})
        MERGE (s)-[r:{relation} {props_cypher}]->(t)
        """
        params = {"source_id": source_id, "target_id": target_id}
        if properties:
            params.update(properties)

        with driver.session() as session:
            session.run(query, params)
        driver.close()
    except Exception:
        # Neo4j optional / air-gap fallback
        pass