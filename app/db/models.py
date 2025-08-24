from datetime import datetime
from typing import Optional

from sqlalchemy import JSON, Column, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


class Incident(Base):
    __tablename__ = "incidents"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    external_id: Mapped[Optional[str]] = mapped_column(String(128), index=True)
    title: Mapped[str] = mapped_column(String(512))
    description: Mapped[str] = mapped_column(Text)
    service: Mapped[Optional[str]] = mapped_column(String(128), index=True)
    priority: Mapped[Optional[str]] = mapped_column(String(32), index=True)
    status: Mapped[Optional[str]] = mapped_column(String(64), index=True)
    resolver_user_id: Mapped[Optional[str]] = mapped_column(String(128), index=True)
    visibility_level: Mapped[Optional[str]] = mapped_column(String(64), default="public")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, index=True)

    rca: Mapped["RCA"] = relationship(back_populates="incident", uselist=False)


class RCA(Base):
    __tablename__ = "rcas"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    incident_id: Mapped[int] = mapped_column(ForeignKey("incidents.id"), unique=True)
    summary: Mapped[Optional[str]] = mapped_column(Text)
    timeline: Mapped[Optional[str]] = mapped_column(Text)
    cause: Mapped[Optional[str]] = mapped_column(Text)
    fix: Mapped[Optional[str]] = mapped_column(Text)
    preventive_actions: Mapped[Optional[str]] = mapped_column(Text)
    sensitivity: Mapped[Optional[str]] = mapped_column(String(64), default="public")

    incident: Mapped[Incident] = relationship(back_populates="rca")


class KnowledgeArticle(Base):
    __tablename__ = "knowledge_articles"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    title: Mapped[str] = mapped_column(String(512))
    body: Mapped[str] = mapped_column(Text)
    source: Mapped[Optional[str]] = mapped_column(String(64))
    url: Mapped[Optional[str]] = mapped_column(String(1024))
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    sensitivity: Mapped[Optional[str]] = mapped_column(String(64), default="public")
    owner_team: Mapped[Optional[str]] = mapped_column(String(128))


class EmbeddingChunk(Base):
    __tablename__ = "embedding_chunks"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    doc_type: Mapped[str] = mapped_column(String(32), index=True)  # incident/rca/article
    doc_id: Mapped[int] = mapped_column(Integer, index=True)
    chunk_text: Mapped[str] = mapped_column(Text)
    vector: Mapped[Optional[bytes]] = mapped_column()  # placeholder if using external vector DB
    # 'metadata' is reserved by SQLAlchemy's Declarative API; use a different attribute name
    meta: Mapped[Optional[dict]] = mapped_column("metadata", JSON)


class AuditEvent(Base):
    __tablename__ = "audit_events"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    ts: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, index=True)
    action: Mapped[str] = mapped_column(String(128))
    details: Mapped[Optional[str]] = mapped_column(Text)
    trace_id: Mapped[Optional[str]] = mapped_column(String(128), index=True)

