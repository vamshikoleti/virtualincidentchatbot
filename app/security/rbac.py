from typing import Optional

from fastapi import Depends, HTTPException, Request, status

from app.settings import settings


def _get_user_role(request: Request) -> str:
    # Stub role extraction from headers for MVP; replace with OIDC in production
    return request.headers.get("X-User-Role", "L1")


def authorize_query(request: Request, role: Optional[str] = Depends(_get_user_role)) -> None:
    if not settings.auth_required:
        return
    if role not in {"L1", "L2", "SME", "Manager", "Security"}:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Unauthorized role")
    # Example: deny confidential-by-default for L1. Fine-grained checks occur in retrieval layer.
    return

