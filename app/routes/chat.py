from typing import Any, Dict, List, Optional

from fastapi import APIRouter, Depends, Header
from sse_starlette.sse import EventSourceResponse
from pydantic import BaseModel

from app.security.rbac import authorize_query
from app.telemetry.audit import audit_event
from app.services.retrieval import HybridRetrievalService


router = APIRouter(tags=["chat"], prefix="/chat")


class ChatQuery(BaseModel):
    message: str
    incident_id: Optional[str] = None
    filters: Optional[Dict[str, Any]] = None


class ChatAnswer(BaseModel):
    answer: str
    citations: List[Dict[str, Any]]
    suggested_tickets: List[Dict[str, Any]]
    experts: List[Dict[str, Any]]
    trace_id: Optional[str] = None


retrieval_service = HybridRetrievalService()


@router.post("/query", response_model=ChatAnswer)
async def chat_query(
    q: ChatQuery,
    x_trace_id: Optional[str] = Header(default=None, alias="X-Trace-Id"),
    _: None = Depends(authorize_query),
):
    audit_event(
        action="chat.query",
        details={"message": q.message, "incident_id": q.incident_id, "filters": q.filters},
        trace_id=x_trace_id,
    )

    retrieval = await retrieval_service.retrieve(q.message, q.filters or {})

    response = ChatAnswer(
        answer=retrieval["answer"],
        citations=retrieval["citations"],
        suggested_tickets=retrieval["suggested_tickets"],
        experts=retrieval["experts"],
        trace_id=x_trace_id,
    )

    audit_event(
        action="chat.response",
        details={
            "citations": response.citations,
            "suggested_tickets": [t.get("id") for t in response.suggested_tickets],
            "experts": [e.get("user_id") for e in response.experts],
        },
        trace_id=x_trace_id,
    )
    return response


@router.post("/query/stream")
async def chat_query_stream(
    q: ChatQuery,
    x_trace_id: Optional[str] = Header(default=None, alias="X-Trace-Id"),
    _: None = Depends(authorize_query),
):
    async def event_generator():
        audit_event("chat.query", {"message": q.message, "stream": True}, x_trace_id)
        retrieval = await retrieval_service.retrieve(q.message, q.filters or {})
        yield {"event": "answer", "data": retrieval["answer"]}
        yield {"event": "citations", "data": str(retrieval["citations"])}
        yield {"event": "done", "data": ""}

    return EventSourceResponse(event_generator())

