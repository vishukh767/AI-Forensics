import hashlib
from typing import Dict
from blake3 import blake3

def compute_dual_stream_hashes(filepath: str, chunk_size: int = 1048576) -> Dict[str, str]:
    """
    Streams file bytes in 1MB chunks to calculate SHA-256 and BLAKE3 simultaneously.
    Prevents loading multi-GB images into memory and ensures zero-byte alteration.
    """
    sha256_h = hashlib.sha256()
    blake3_h = blake3()

    with open(filepath, "rb") as f:
        while chunk := f.read(chunk_size):
            sha256_h.update(chunk)
            blake3_h.update(chunk)

    return {
        "sha256": sha256_h.hexdigest(),
        "blake3": blake3_h.hexdigest()
    }

def verify_hash_integrity(filepath: str, expected_sha256: str) -> bool:
    """
    Validates that evidence has not drifted or been tampered with post-acquisition.
    """
    current = compute_dual_stream_hashes(filepath)
    return current["sha256"].lower() == expected_sha256.lower()