import json
import sys
from datetime import datetime, timezone
from typing import Any, Dict, Optional

from sqlalchemy.orm import Session

from app.settings import settings
from app.db.session import SessionLocal
from app.db.models import AuditEvent


def audit_event(action: str, details: Dict[str, Any], trace_id: Optional[str] = None) -> None:
    if not settings.enable_audit_logging:
        return
    payload = json.dumps(details)
    # Persist to DB (best-effort, swallow exceptions)
    try:
        db: Session = SessionLocal()
        db.add(AuditEvent(action=action, details=payload, trace_id=trace_id))
        db.commit()
    except Exception:  # noqa: BLE001
        pass
    finally:
        try:
            db.close()
        except Exception:
            pass
    # Also print to stdout for container logs
    event = {
        "ts": datetime.now(timezone.utc).isoformat(),
        "action": action,
        "details": details,
        "trace_id": trace_id,
    }
    sys.stdout.write(json.dumps(event) + "\n")
    sys.stdout.flush()

