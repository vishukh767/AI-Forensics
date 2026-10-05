from datetime import datetime, timezone
import clickhouse_connect
from neo4j import GraphDatabase

# Database credentials
CLICKHOUSE_HOST = "localhost"
CLICKHOUSE_PORT = 8123
CLICKHOUSE_USER = "default"
CLICKHOUSE_PASS = "ForensicTimeline2026!"

NEO4J_URI = "bolt://localhost:7687"
NEO4J_USER = "neo4j"
NEO4J_PASS = "ForensicGraph2026!"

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
    confidence_score: float = 1.0
):
    """
    Writes an event row into ClickHouse unified_forensic_timeline.
    """
    client = clickhouse_connect.get_client(
        host=CLICKHOUSE_HOST,
        port=CLICKHOUSE_PORT,
        username=CLICKHOUSE_USER,
        password=CLICKHOUSE_PASS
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

def insert_graph_relation(
    source_label: str,
    source_id: str,
    relation: str,
    target_label: str,
    target_id: str,
    properties: dict = None
):
    """
    Creates or updates entities and edges in the Neo4j knowledge graph.
    """
    driver = GraphDatabase.driver(NEO4J_URI, auth=(NEO4J_USER, NEO4J_PASS))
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