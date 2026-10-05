from fastapi.testclient import TestClient
from services.api.main import app

client = TestClient(app)

def run_api_tests():
    print("=== Testing Section 6: Unified FastAPI Backend ===")

    # 1. Test Health / Root Check
    print("[*] 1. Checking API Root & Statutory Compliance status...")
    res = client.get("/")
    assert res.status_code == 200
    print(f"    [+] Response: {res.json()['system']} ({res.json()['status']})")

    # 2. Test Copilot Endpoint
    print("[*] 2. Querying Copilot endpoint...")
    res = client.post(
        "/api/v1/copilot/query",
        json={"case_id": "CR-CYBER-2026-001", "query": "test_exhibit_01.raw"}
    )
    assert res.status_code == 200
    data = res.json()
    print(f"    [+] Copilot Verdict: {data['verdict']}")
    assert len(data["citations"]) > 0

    # 3. Test Graph Endpoint
    print("[*] 3. Retrieving Cytoscape correlation graph...")
    res = client.get("/api/v1/graph/CR-CYBER-2026-001")
    assert res.status_code == 200
    graph = res.json()
    print(f"    [+] Graph Nodes: {len(graph['nodes'])}, Edges: {len(graph['edges'])}")
    assert len(graph["nodes"]) > 0

    print("\n[SUCCESS] Section 6 Backend API layer fully operational!")

if __name__ == "__main__":
    run_api_tests()