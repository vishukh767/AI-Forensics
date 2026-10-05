import json
from services.copilot.forensic_copilot import ForensicCopilot

def run_copilot_test():
    print("=== Testing Section 5: Local Forensic Copilot & RAG Engine ===")

    copilot = ForensicCopilot(case_id="CR-CYBER-2026-001")

    # Test Case 1: Inquire about known ingested evidence
    query_1 = "Show me evidence regarding test_exhibit_01.raw"
    print(f"\n[*] 1. Asking Investigator Query: '{query_1}'...")
    response_1 = copilot.answer_investigator_query(query_1)
    print(json.dumps(response_1, indent=2))

    assert response_1["verdict"] == "EVIDENCE_CONFIRMED", "Failed to correlate known evidence!"
    assert len(response_1["citations"]) > 0, "Response lacked mandatory cryptographic citations!"

    # Test Case 2: Zero-Hallucination Guardrail Check (Inquire about non-existent artifact)
    query_2 = "Did the suspect delete confidential_passwords.xlsx?"
    print(f"\n[*] 2. Testing Zero-Hallucination Guardrail: '{query_2}'...")
    response_2 = copilot.answer_investigator_query(query_2)
    print(json.dumps(response_2, indent=2))

    assert response_2["verdict"] == "NO_CORROBORATING_EVIDENCE", "Guardrail failed to reject unverified claim!"
    print("\n[SUCCESS] Section 5 Forensic Copilot & Guardrails verified!")

if __name__ == "__main__":
    run_copilot_test()