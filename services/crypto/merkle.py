import os
from typing import List, Dict, Any, Optional
import hashlib

def sha256_hash(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()

class ForensicMerkleTree:
    """
    Cryptographic Merkle Tree for maintaining an immutable custody chain of seized evidence items.
    Allows generating leaf inclusion proofs and computing the single root hash for court admissibility.
    """
    def __init__(self, leaf_hashes: Optional[List[str]] = None):
        self.leaves: List[str] = [h.lower() for h in (leaf_hashes or [])]
        self.levels: List[List[str]] = []
        if self.leaves:
            self._build_tree()

    def add_leaf(self, leaf_hash: str) -> None:
        self.leaves.append(leaf_hash.lower())
        self._build_tree()

    def _build_tree(self) -> None:
        if not self.leaves:
            self.levels = []
            return

        current_level = self.leaves[:]
        self.levels = [current_level]

        while len(current_level) > 1:
            next_level: List[str] = []
            for i in range(0, len(current_level), 2):
                left = current_level[i]
                if i + 1 < len(current_level):
                    right = current_level[i + 1]
                else:
                    right = left  # Duplicate odd node
                combined = hashlib.sha256((left + right).encode("utf-8")).hexdigest()
                next_level.append(combined)
            current_level = next_level
            self.levels.append(current_level)

    @property
    def root(self) -> Optional[str]:
        if not self.levels or not self.levels[-1]:
            return None
        return self.levels[-1][0]

    def get_audit_proof(self, leaf_index: int) -> Dict[str, Any]:
        """
        Generates an audit trail path proving a specific evidence item is in the Merkle Root.
        """
        if leaf_index < 0 or leaf_index >= len(self.leaves):
            raise IndexError("Leaf index out of bounds")

        proof: List[Dict[str, str]] = []
        idx = leaf_index

        for level_idx in range(len(self.levels) - 1):
            level = self.levels[level_idx]
            is_right_sibling = (idx % 2 == 0)
            sibling_idx = idx + 1 if is_right_sibling else idx - 1

            if sibling_idx < len(level):
                sibling_hash = level[sibling_idx]
            else:
                sibling_hash = level[idx]

            proof.append({
                "position": "right" if is_right_sibling else "left",
                "hash": sibling_hash
            })
            idx = idx // 2

        return {
            "leaf": self.leaves[leaf_index],
            "index": leaf_index,
            "root": self.root,
            "proof": proof
        }

    @staticmethod
    def verify_proof(leaf: str, proof: List[Dict[str, str]], root: str) -> bool:
        """
        Verifies that a leaf hash is mathematically part of the target Merkle Root.
        """
        current = leaf.lower()
        for step in proof:
            sibling = step["hash"].lower()
            if step["position"] == "right":
                combined = hashlib.sha256((current + sibling).encode("utf-8")).hexdigest()
            else:
                combined = hashlib.sha256((sibling + current).encode("utf-8")).hexdigest()
            current = combined
        return current == root.lower()
