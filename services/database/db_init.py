import os
import time
from minio import Minio
from neo4j import GraphDatabase
import clickhouse_connect
import psycopg2

def init_minio():
    print("[*] 1/4 Connecting to MinIO...")
    client = Minio(
        "localhost:9000",
        access_key="idff_admin",
        secret_key="ForensicPassword2026!",
        secure=False
    )
    bucket_name = "evidence-vault"
    if not client.bucket_exists(bucket_name):
        client.make_bucket(bucket_name, object_lock=True)
        print(f"    [+] Created WORM-locked bucket: '{bucket_name}'")
    else:
        print(f"    [+] Bucket '{bucket_name}' already exists.")

def init_postgres():
    print("[*] 2/4 Initializing PostgreSQL & pgvector...")
    conn = psycopg2.connect(
        host="localhost",
        port=5432,
        dbname="idff_cases",
        user="idff_user",
        password="ForensicRelational2026!"
    )
    conn.autocommit = True
    with conn.cursor() as cur:
        with open(os.path.join("docker", "init-scripts", "02_postgres_schema.sql"), "r", encoding="utf-8") as f:
            cur.execute(f.read())
    conn.close()
    print("    [+] PostgreSQL tables, HNSW indexes, and ledger initialized.")

def init_clickhouse():
    print("[*] 3/4 Initializing ClickHouse Timeline...")
    client = clickhouse_connect.get_client(
        host="localhost",
        port=8123,
        username="default",
        password="ForensicTimeline2026!"
    )
    with open(os.path.join("docker", "init-scripts", "01_clickhouse_schema.sql"), "r", encoding="utf-8") as f:
        statements = f.read().split(";")
        for stmt in statements:
            if stmt.strip():
                client.command(stmt)
    print("    [+] ClickHouse unified_forensic_timeline table created.")

def init_neo4j():
    print("[*] 4/4 Initializing Neo4j CASE/UCO Constraints...")
    driver = GraphDatabase.driver(
        "bolt://localhost:7687",
        auth=("neo4j", "ForensicGraph2026!")
    )
    with open(os.path.join("docker", "init-scripts", "03_neo4j_constraints.cypher"), "r", encoding="utf-8") as f:
        statements = [line.strip() for line in f.read().split(";") if line.strip() and not line.strip().startswith("//")]
        with driver.session() as session:
            for stmt in statements:
                session.run(stmt)
    driver.close()
    print("    [+] Neo4j constraints & indexes applied.")

if __name__ == "__main__":
    print("=== Initializing IDFF Storage & Database Layer ===")
    try:
        init_minio()
        init_postgres()
        init_clickhouse()
        init_neo4j()
        print("\n[SUCCESS] Section 1 Database & Storage Layer is fully operational.")
    except Exception as e:
        print(f"\n[ERROR] Database initialization failed: {e}")