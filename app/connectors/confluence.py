from typing import Any, Dict, List

import httpx


class ConfluenceClient:
    def __init__(self, base_url: str, token: str) -> None:
        self.base_url = base_url.rstrip("/")
        self.token = token

    async def search_pages(self, query: str, limit: int = 20) -> List[Dict[str, Any]]:
        # Stubbed implementation; wire actual Confluence API in later phases
        _ = (query, limit)
        return []

