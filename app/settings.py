from functools import lru_cache
from typing import List

from pydantic import Field
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    cors_allow_origins: List[str] = Field(default_factory=lambda: ["*"])
    auth_required: bool = True

    bm25_top_k: int = 50
    vector_top_k: int = 50
    rerank_top_n: int = 12

    enable_audit_logging: bool = True

    # Data stores
    database_url: str = "postgresql+psycopg2://app:app@localhost:5432/incidentdb"
    redis_url: str = "redis://localhost:6379/0"

    model_config = {
        "env_file": ".env",
        "env_file_encoding": "utf-8",
        # Ignore unknown keys in .env (e.g., frontend-specific variables)
        "extra": "ignore",
    }


@lru_cache()
def get_settings() -> Settings:
    return Settings()


settings = get_settings()

