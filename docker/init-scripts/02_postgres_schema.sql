CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS cases (
    case_id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    assigned_officer VARCHAR(128) NOT NULL,
    status VARCHAR(32) DEFAULT 'ACTIVE',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    sealed_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS evidence_registry (
    evidence_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id VARCHAR(64) REFERENCES cases(case_id) ON DELETE RESTRICT,
    file_name VARCHAR(255) NOT NULL,
    s3_path VARCHAR(512) NOT NULL,
    sha256_hash CHAR(64) NOT NULL,
    blake3_hash CHAR(64) NOT NULL,
    size_bytes BIGINT NOT NULL,
    acquired_by VARCHAR(128) NOT NULL,
    acquired_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_sha256_per_case UNIQUE (case_id, sha256_hash)
);

CREATE TABLE IF NOT EXISTS chain_of_custody_ledger (
    block_index BIGSERIAL PRIMARY KEY,
    case_id VARCHAR(64) REFERENCES cases(case_id),
    previous_hash CHAR(64) NOT NULL,
    action_type VARCHAR(64) NOT NULL,
    investigator_id VARCHAR(128) NOT NULL,
    record_hash CHAR(64) NOT NULL,
    merkle_root CHAR(64) NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS forensic_document_vectors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id VARCHAR(64) REFERENCES cases(case_id),
    evidence_id UUID REFERENCES evidence_registry(evidence_id),
    document_chunk TEXT NOT NULL,
    source_file VARCHAR(255),
    page_or_offset VARCHAR(64),
    embedding vector(1536),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_doc_vectors ON forensic_document_vectors 
USING hnsw (embedding vector_cosine_ops);