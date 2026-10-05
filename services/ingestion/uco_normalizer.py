import uuid
from datetime import datetime, timezone
from typing import Any, Dict, Optional

def format_utc_timestamp(dt: Optional[datetime] = None) -> str:
    if dt is None:
        dt = datetime.now(timezone.utc)
    return dt.isoformat().replace("+00:00", "Z")

def build_uco_file_event(
    case_id: str,
    filename: str,
    filepath: str,
    size_bytes: int,
    sha256: str,
    source_type: str,
    macb_timestamps: Dict[str, Any]
) -> Dict[str, Any]:
    """
    Creates a CASE/UCO 2.0 JSON-LD observable facet for ingested filesystem artifacts.
    """
    artifact_id = f"kb:artifact-{uuid.uuid4()}"
    return {
        "@context": {
            "uco-core": "https://ontology.unifiedcyberontology.org/uco/core/",
            "uco-observable": "https://ontology.unifiedcyberontology.org/uco/observable/",
            "case-investigation": "https://ontology.caseontology.org/case/investigation/"
        },
        "@graph": [
            {
                "@id": artifact_id,
                "@type": "uco-observable:ObservableObject",
                "case_id": case_id,
                "source_type": source_type,
                "uco-core:hasFacet": [
                    {
                        "@type": "uco-observable:FileFacet",
                        "uco-observable:fileName": filename,
                        "uco-observable:filePath": filepath,
                        "uco-observable:sizeInBytes": size_bytes,
                        "uco-observable:hashes": {
                            "uco-observable:hashMethod": "SHA256",
                            "uco-observable:hashValue": sha256
                        }
                    },
                    {
                        "@type": "uco-observable:FileSystemFacet",
                        "uco-observable:accessedTime": macb_timestamps.get("atime"),
                        "uco-observable:createdTime": macb_timestamps.get("crtime"),
                        "uco-observable:modifiedTime": macb_timestamps.get("mtime")
                    }
                ]
            }
        ]
    }