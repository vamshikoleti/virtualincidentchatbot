from typing import Any, Dict, List, Tuple

import faiss  # type: ignore
from rank_bm25 import BM25Okapi


class InMemoryIndex:
    def __init__(self) -> None:
        self.documents: List[str] = []
        self.ids: List[Tuple[str, int]] = []  # (doc_type, doc_id)
        self.bm25: BM25Okapi | None = None
        self.faiss_index: faiss.IndexFlatIP | None = None
        self.embeddings: List[List[float]] = []

    def build(self, docs: List[Tuple[str, int, str, List[float]]]) -> None:
        self.documents = [d[2] for d in docs]
        self.ids = [(d[0], d[1]) for d in docs]
        tokenized = [doc.lower().split() for doc in self.documents]
        self.bm25 = BM25Okapi(tokenized)
        self.embeddings = [d[3] for d in docs]
        if self.embeddings:
            dim = len(self.embeddings[0])
            self.faiss_index = faiss.IndexFlatIP(dim)
            import numpy as np

            mat = np.array(self.embeddings, dtype="float32")
            faiss.normalize_L2(mat)
            self.faiss_index.add(mat)

    def search(self, query: str, query_vec: List[float], bm25_k: int, vec_k: int) -> List[int]:
        import numpy as np

        candidates: set[int] = set()
        if self.bm25:
            scores = self.bm25.get_scores(query.lower().split())
            top = list(reversed(sorted(range(len(scores)), key=lambda i: scores[i])))[:bm25_k]
            candidates.update(top)
        if self.faiss_index and query_vec:
            q = np.array([query_vec], dtype="float32")
            faiss.normalize_L2(q)
            _, idxs = self.faiss_index.search(q, vec_k)
            candidates.update(idxs[0].tolist())
        return list(candidates)


class HybridRetrievalService:
    def __init__(self) -> None:
        self.index = InMemoryIndex()
        # Placeholder: build a tiny sample index. Replace with DB-backed ingestion.
        sample_docs: List[Tuple[str, int, str, List[float]]] = [
            ("incident", 1, "Database connection timeout impacting service checkout", [0.1, 0.2, 0.3]),
            ("rca", 1, "Root cause: exhausted DB connection pool; mitigation: increase pool, fix leak", [0.11, 0.18, 0.27]),
            ("article", 1, "Troubleshooting guide: DB pool exhaustion and timeouts", [0.12, 0.19, 0.25]),
        ]
        self.index.build(sample_docs)

    async def retrieve(self, query: str, filters: Dict[str, Any]) -> Dict[str, Any]:
        # TODO: Embed query using sentence-transformers; for MVP, reuse a toy vector
        query_vec = [0.1, 0.2, 0.3]
        cand_idxs = self.index.search(query, query_vec, bm25_k=20, vec_k=20)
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

