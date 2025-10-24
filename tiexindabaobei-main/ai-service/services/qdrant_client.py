import os
from typing import Optional

try:
    from qdrant_client import QdrantClient
except Exception:  # noqa: BLE001
    QdrantClient = None  # type: ignore


def get_qdrant_client() -> Optional["QdrantClient"]:
    if QdrantClient is None:
        return None
    url = os.getenv("QDRANT_URL", "http://localhost:6333")
    return QdrantClient(url=url)


def is_healthy() -> bool:
    client = get_qdrant_client()
    if client is None:
        return False
    try:
        _ = client.get_collections()
        return True
    except Exception:  # noqa: BLE001
        return False


