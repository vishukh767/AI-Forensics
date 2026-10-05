import os
from services.ingestion.batch_ingest import ingest_forensic_artifact
from services.copilot.forensic_copilot import ForensicCopilot

def run_evtx_test():
    print("=== Testing Windows Event Log (.evtx) Ingestion ===")

    # Target a standard local Windows EVTX log
    system_evtx = r"C:\Windows\System32\Winevt\Logs\Application.evtx"

    if not os.path.exists(system_evtx):
        print(f"[!] System log {system_evtx} not accessible without elevation.")
        return

    print(f"[*] Ingesting sample slice from {system_evtx}...")
    try:
        res = ingest_forensic_artifact(
            case_id="CR-CYBER-2026-001",
            file_path=system_evtx,
            investigator="Inspector_Sharma"
        )
        print(f"[+] Total EVTX events normalized: {res['records']}")

        # Verify through Copilot
        copilot = ForensicCopilot(case_id="CR-CYBER-2026-001")
        query = "EventID"
        answer = copilot.answer_investigator_query(query)
        print(f"\nCopilot Verdict: {answer['verdict']}")
        if answer['citations']:
            print(f"Sample Citation Target: {answer['citations'][0]['target_artifact']}")
    except PermissionError:
        print("[!] Permission denied reading live system log. Standard user mode confirmed.")

if __name__ == "__main__":
    run_evtx_test()