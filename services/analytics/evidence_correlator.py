import json
from typing import Dict, List, Any
import networkx as nx

# Standard Forensic MITRE ATT&CK Mapping Dictionary
MITRE_MAPPING = {
    "PHISHING_EMAIL": {"id": "T1566.001", "tactic": "Initial Access", "name": "Spearphishing Attachment"},
    "PROCESS_EXECUTION": {"id": "T1059.001", "tactic": "Execution", "name": "Command and Scripting Interpreter: PowerShell"},
    "REGISTRY_PERSISTENCE": {"id": "T1547.001", "tactic": "Persistence", "name": "Registry Run Keys"},
    "LATERAL_SMB": {"id": "T1021.002", "tactic": "Lateral Movement", "name": "Remote Services: SMB/Windows Admin Shares"},
    "DATA_EXFILTRATION": {"id": "T1048.003", "tactic": "Exfiltration", "name": "Exfiltration Over Unencrypted Protocol"}
}

class EvidenceCorrelator:
    """
    Cross-evidence correlation engine linking multi-source forensic artifacts
    into a unified attack graph mapped to MITRE ATT&CK.
    """

    def __init__(self, case_id: str):
        self.case_id = case_id
        self.graph = nx.DiGraph()

    def add_entity(self, entity_id: str, entity_type: str, properties: Dict[str, Any]):
        """Adds a CASE/UCO entity node (e.g., User, Device, File, IP)."""
        self.graph.add_node(
            entity_id,
            entity_type=entity_type,
            **properties
        )

    def add_correlation_edge(
        self,
        source_id: str,
        target_id: str,
        action_type: str,
        timestamp_utc: str,
        confidence: float = 1.0
    ):
        """Adds a directional forensic relationship edge with MITRE ATT&CK enrichment."""
        mitre_info = MITRE_MAPPING.get(action_type, {
            "id": "T0000",
            "tactic": "Unknown",
            "name": action_type
        })

        self.graph.add_edge(
            source_id,
            target_id,
            action_type=action_type,
            timestamp=timestamp_utc,
            confidence=confidence,
            mitre_id=mitre_info["id"],
            mitre_tactic=mitre_info["tactic"],
            mitre_name=mitre_info["name"]
        )

    def reconstruct_attack_path(self, start_node: str, end_node: str) -> List[Dict[str, Any]]:
        """
        Traces the shortest high-confidence attack propagation path
        from the initial breach vector to the target exfiltration/impact node.
        """
        try:
            path = nx.shortest_path(self.graph, source=start_node, target=end_node)
        except nx.NetworkXNoPath:
            return []

        chain = []
        for i in range(len(path) - 1):
            u, v = path[i], path[i + 1]
            edge_data = self.graph.get_edge_data(u, v)
            chain.append({
                "step": i + 1,
                "source_node": u,
                "source_type": self.graph.nodes[u].get("entity_type"),
                "target_node": v,
                "target_type": self.graph.nodes[v].get("entity_type"),
                "action": edge_data.get("action_type"),
                "mitre_technique": f"{edge_data.get('mitre_id')}: {edge_data.get('mitre_name')}",
                "mitre_tactic": edge_data.get("mitre_tactic"),
                "timestamp": edge_data.get("timestamp"),
                "confidence": edge_data.get("confidence")
            })
        return chain

    def export_cytoscape_json(self) -> Dict[str, Any]:
        """Exports the correlation graph for the Next.js visual canvas."""
        elements = {"nodes": [], "edges": []}

        for node, attrs in self.graph.nodes(data=True):
            elements["nodes"].append({
                "data": {
                    "id": node,
                    "label": attrs.get("label", node),
                    "type": attrs.get("entity_type", "Artifact")
                }
            })

        for u, v, attrs in self.graph.edges(data=True):
            elements["edges"].append({
                "data": {
                    "id": f"{u}->{v}",
                    "source": u,
                    "target": v,
                    "label": attrs.get("mitre_id", attrs.get("action_type")),
                    "tactic": attrs.get("mitre_tactic")
                }
            })

        return elements