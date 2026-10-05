import os
from scapy.all import wrpcap, Ether, IP, TCP, UDP, DNS, DNSQR
from services.ingestion.batch_ingest import ingest_forensic_artifact
from services.copilot.forensic_copilot import ForensicCopilot

def run_parser_test():
    print("=== Testing Deep File Ingestion Engine (PCAP Stream) ===")
    test_pcap = "sample_traffic.pcap"

    # 1. Synthesize forensic network capture
    print("[*] 1. Synthesizing test PCAP file with DNS & C2 TCP traffic...")
    packets = [
        # Malicious DNS query to c2-beacon.darknet.in
        Ether()/IP(src="192.168.1.105", dst="8.8.8.8")/UDP(sport=53000, dport=53)/DNS(rd=1, qd=DNSQR(qname="c2-beacon.darknet.in")),
        # Outbound TCP payload session to C2 server 198.51.100.55
        Ether()/IP(src="192.168.1.105", dst="198.51.100.55")/TCP(sport=49882, dport=443, flags="PA")/b"MALICIOUS_ENCRYPTED_EXFIL_STREAM"
    ]
    wrpcap(test_pcap, packets)

    # 2. Run Batch Ingestion into ClickHouse and Neo4j
    print("[*] 2. Ingesting PCAP into ClickHouse & Neo4j...")
    res = ingest_forensic_artifact(
        case_id="CR-CYBER-2026-001",
        file_path=test_pcap,
        investigator="Inspector_Sharma"
    )
    assert res["records"] > 0, "No records parsed from PCAP!"

    # 3. Query the Copilot to verify instant timeline retrievability
    print("[*] 3. Testing Copilot retrieval on parsed PCAP artifacts...")
    copilot = ForensicCopilot(case_id="CR-CYBER-2026-001")
    answer = copilot.answer_investigator_query("c2-beacon.darknet.in")

    print("\n--- COPILOT VERIFICATION ---")
    print(f"Verdict: {answer['verdict']}")
    print(f"Answer:  {answer['answer']}")
    print(f"Hash Citation: {answer['citations'][0]['cryptographic_hash_sha256']}")

    # Cleanup
    if os.path.exists(test_pcap):
        os.remove(test_pcap)

    print("\n[SUCCESS] Deep file parsing pipeline verified end-to-end!")

if __name__ == "__main__":
    run_parser_test()