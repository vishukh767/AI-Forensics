CREATE DATABASE IF NOT EXISTS idff_forensics;

CREATE TABLE IF NOT EXISTS idff_forensics.unified_forensic_timeline (
    event_id UUID DEFAULT generateUUIDv4(),
    case_id LowCardinality(String),
    timestamp_utc DateTime64(6, 'UTC'),
    source_type LowCardinality(String),
    host_id LowCardinality(String),
    artifact_category LowCardinality(String),
    actor_identity String,
    action_performed String,
    target_object String,
    raw_payload String,
    sha256_ref String,
    confidence_score Float32 DEFAULT 1.0,
    created_at DateTime DEFAULT now()
) ENGINE = MergeTree()
PARTITION BY (case_id, toYYYYMM(timestamp_utc))
ORDER BY (case_id, timestamp_utc, source_type);