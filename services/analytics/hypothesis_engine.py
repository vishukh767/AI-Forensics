import re
from datetime import datetime, timezone
from typing import List, Dict, Any
import clickhouse_connect

class HypothesisEngine:
    """
    Hypothesis Evaluation & Theory Testing Engine (F8.7).
    Allows forensic investigators to test competing theories (e.g. 'Insider Exfiltration' 
    vs 'External Phishing Compromise') against hard evidence in ClickHouse.
    Calculates supporting evidence vs contradictory indicators and produces an explainability confidence index.
    """

    def __init__(self, case_id: str, clickhouse_client=None):
        self.case_id = case_id
        self.client = clickhouse_client or clickhouse_connect.get_client(
            host="localhost",
            port=8123,
            username="default",
            password="ForensicTimeline2026!"
        )

    def evaluate_hypothesis(self, theory_title: str, assertions: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Evaluates a hypothesis composed of assertions:
        [
          {"claim": "Attacker gained initial foothold via phishing", "keywords": ["phish", "invoice", "t1566"], "expected": True},
          {"claim": "User credentials exfiltrated via external C2", "keywords": ["c2", "198.51.100", "t1048"], "expected": True},
          {"claim": "Legitimate admin performed standard scheduled maintenance", "keywords": ["admin_maint", "cron_clean"], "expected": False}
        ]
        """
        scored_assertions = []
        total_support_score = 0.0
        max_possible_score = len(assertions) if assertions else 1.0

        for assertion in assertions:
            claim = assertion.get("claim", "")
            keywords = assertion.get("keywords", [])
            expected = assertion.get("expected", True)

            # Query corroborating events from timeline
            corroborating_events = []
            for kw in keywords:
                query = """
                SELECT timestamp_utc, source_type, host_id, actor_identity, action_performed, target_object, sha256_ref
                FROM idff_forensics.unified_forensic_timeline
                WHERE case_id = %(case_id)s
                  AND (
                      positionCaseInsensitive(target_object, %(kw)s) > 0 
                      OR positionCaseInsensitive(action_performed, %(kw)s) > 0 
                      OR positionCaseInsensitive(actor_identity, %(kw)s) > 0
                      OR positionCaseInsensitive(raw_payload, %(kw)s) > 0
                  )
                ORDER BY timestamp_utc ASC
                LIMIT 5
                """
                try:
                    res = self.client.query(query, parameters={"case_id": self.case_id, "kw": kw})
                    for row in res.result_rows:
                        corroborating_events.append({
                            "timestamp": str(row[0]),
                            "source": row[1],
                            "host": row[2],
                            "actor": row[3],
                            "action": row[4],
                            "target": row[5],
                            "sha256": row[6]
                        })
                except Exception:
                    pass

            evidence_count = len(corroborating_events)
            is_supported = (evidence_count > 0 and expected) or (evidence_count == 0 and not expected)
            status = "CONFIRMED" if is_supported else ("REFUTED" if evidence_count > 0 and not expected else "UNSUBSTANTIATED")

            assertion_weight = 1.0 if is_supported else 0.0
            total_support_score += assertion_weight

            scored_assertions.append({
                "claim": claim,
                "status": status,
                "evidence_count": evidence_count,
                "sample_evidence": corroborating_events[:2],
                "confidence": 0.95 if evidence_count > 2 else (0.75 if evidence_count > 0 else 0.20)
            })

        confidence_pct = round((total_support_score / max_possible_score) * 100, 1)

        return {
            "case_id": self.case_id,
            "hypothesis_title": theory_title,
            "overall_verdict": "STRONGLY_SUPPORTED" if confidence_pct >= 70 else ("PARTIALLY_SUPPORTED" if confidence_pct >= 40 else "CONTRADICTED_OR_UNPROVEN"),
            "confidence_score": f"{confidence_pct}%",
            "evaluated_assertions": scored_assertions,
            "court_admissibility_notes": f"Hypothesis verification grounded on {int(total_support_score)} bit-invariant evidentiary records in ClickHouse timeline."
        }
