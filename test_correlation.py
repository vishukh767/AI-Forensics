import json
from services.analytics.evidence_correlator import EvidenceCorrelator

def run_correlation_test():
    print("=== Testing Section 4: Cross-Evidence Correlation & Attack Path Engine ===")

    correlator = EvidenceCorrelator(case_id="CR-CYBER-2026-001")

    # 1. Register Multi-Source Entities (CASE / UCO Nodes)
    print("[*] 1. Ingesting multi-source entities into correlation graph...")
    correlator.add_entity("actor:external_attacker", "Attacker", {"label": "Threat Actor: APT-IND"})
    correlator.add_entity("email:spearphish_01", "EmailMessage", {"label": "Phishing Invoice #991"})
    correlator.add_entity("host:workstation_jdoe", "Device", {"label": "Endpoint: JDOE-LAPTOP"})
    correlator.add_entity("file:payload_staged", "FileObject", {"label": "payload.exe (SHA-256)"})
    correlator.add_entity("host:internal_db", "Device", {"label": "Database Server (10.0.0.50)"})
    correlator.add_entity("net:c2_ip", "IPAddress", {"label": "Foreign C2 IP (198.51.100.22)"})

    # 2. Add Directional Forensic Relationships with Timestamps
    print("[*] 2. Establishing cross-evidence correlation links...")
    correlator.add_correlation_edge(
        "actor:external_attacker", "email:spearphish_01",
        action_type="PHISHING_EMAIL",
        timestamp_utc="2026-10-02T10:00:00Z"
    )
    correlator.add_correlation_edge(
        "email:spearphish_01", "host:workstation_jdoe",
        action_type="PROCESS_EXECUTION",
        timestamp_utc="2026-10-02T10:05:12Z"
    )
    correlator.add_correlation_edge(
        "host:workstation_jdoe", "file:payload_staged",
        action_type="REGISTRY_PERSISTENCE",
        timestamp_utc="2026-10-02T10:05:30Z"
    )
    correlator.add_correlation_edge(
        "file:payload_staged", "host:internal_db",
        action_type="LATERAL_SMB",
        timestamp_utc="2026-10-02T10:14:02Z"
    )
    correlator.add_correlation_edge(
        "host:internal_db", "net:c2_ip",
        action_type="DATA_EXFILTRATION",
        timestamp_utc="2026-10-02T10:22:45Z"
    )

    # 3. Automatically Reconstruct the Attack Chain
    print("[*] 3. Synthesizing end-to-end incident attack tree...")
    attack_chain = correlator.reconstruct_attack_path(
        start_node="actor:external_attacker",
        end_node="net:c2_ip"
    )

    print("\n--- RECONSTRUCTED MITRE ATT&CK ATTACK SEQUENCE ---")
    for step in attack_chain:
        print(f"Step {step['step']}: [{step['mitre_tactic']}] {step['source_node']} -> {step['target_node']}")
        print(f"        Technique : {step['mitre_technique']}")
        print(f"        Timestamp : {step['timestamp']}")

    # 4. Verify Cytoscape JSON generation for UI canvas
    print("\n[*] 4. Generating Cytoscape UI canvas export...")
    cytoscape_data = correlator.export_cytoscape_json()
    print(f"    Nodes exported: {len(cytoscape_data['nodes'])}")
    print(f"    Edges exported: {len(cytoscape_data['edges'])}")

    assert len(attack_chain) == 5, "Attack path reconstruction incomplete!"
    assert len(cytoscape_data['nodes']) == 6, "Cytoscape node count mismatch!"
    print("\n[SUCCESS] Section 4 Cross-Evidence Correlation Engine verified!")

if __name__ == "__main__":
    run_correlation_test()