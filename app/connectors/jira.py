from typing import Any, Dict, List

import httpx


class JiraClient:
    def __init__(self, base_url: str, token: str) -> None:
        self.base_url = base_url.rstrip("/")
        self.token = token

    async def search_incidents(self, jql: str, limit: int = 50) -> List[Dict[str, Any]]:
        # Stubbed implementation; wire actual Jira API in later phases
        _ = (jql, limit)
        return []

