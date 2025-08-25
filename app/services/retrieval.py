from typing import Any, Dict, List, Tuple

from rank_bm25 import BM25Okapi


class InMemoryIndex:
    def __init__(self) -> None:
        self.documents: List[str] = []
        self.ids: List[Tuple[str, int]] = []  # (doc_type, doc_id)
        self.bm25: BM25Okapi | None = None

    def build(self, docs: List[Tuple[str, int, str]]) -> None:
        self.documents = [d[2] for d in docs]
        self.ids = [(d[0], d[1]) for d in docs]
        tokenized = [doc.lower().split() for doc in self.documents]
        self.bm25 = BM25Okapi(tokenized)

    def search(self, query: str, bm25_k: int) -> List[int]:
        candidates: set[int] = set()
        if self.bm25:
            scores = self.bm25.get_scores(query.lower().split())
            top = list(reversed(sorted(range(len(scores)), key=lambda i: scores[i])))[:bm25_k]
            candidates.update(top)
        return list(candidates)


class HybridRetrievalService:
    def __init__(self) -> None:
        self.index = InMemoryIndex()
        # Placeholder: build a tiny sample index. Replace with DB-backed ingestion.
        sample_docs: List[Tuple[str, int, str]] = [
            ("incident", 1, "Database connection timeout impacting service checkout"),
            ("rca", 1, "Root cause: exhausted DB connection pool; mitigation: increase pool, fix leak"),
            ("article", 1, "Troubleshooting guide: DB pool exhaustion and timeouts"),
        ]
        self.index.build(sample_docs)

    async def retrieve(self, query: str, filters: Dict[str, Any]) -> Dict[str, Any]:
        cand_idxs = self.index.search(query, bm25_k=20)
        citations: List[Dict[str, Any]] = []
        for i in cand_idxs[:5]:
            doc_type, doc_id = self.index.ids[i]
            citations.append({"type": doc_type, "id": doc_id, "snippet": self.index.documents[i][:200]})

        suggested_tickets = [c for c in citations if c["type"] == "incident"]
        experts: List[Dict[str, Any]] = []
        if suggested_tickets:
            experts.append({"user_id": "resolver@example.com", "reason": "Resolved similar incidents"})

        return {
            "answer": "Here are similar incidents, RCA summaries, and guidance based on indexed data.",
            "citations": citations,
            "suggested_tickets": suggested_tickets,
            "experts": experts,
        }

