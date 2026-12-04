from pydantic import SecretStr, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "AI Meeting Workspace"
    app_version: str = "0.1.0"
    database_url: str = "postgresql+psycopg://meeting_user:meeting_password@localhost:5432/meeting_workspace"
    jwt_secret_key: str = "change-this-to-a-long-random-secret"
    redis_url: str = "redis://localhost:6379/0"
    jwt_algorithm: str = "HS256"
    jwt_access_token_expire_minutes: int = 43200  # 30 days

    turn_urls: str = ""
    turn_shared_secret: SecretStr | None = None

    # LLM & AI configurations
    openai_api_key: str | None = None
    gemini_api_key: str | None = None
    hf_token: str | None = None
    llm_provider: str = "auto"  # "auto", "gemini", or "openai"
    llm_model: str = "gemini-1.5-flash"
    openai_model: str = "gpt-4o-mini"
    embedding_model: str = "text-embedding-004"

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
    )

    @model_validator(mode="after")
    def normalize_database_url(self) -> "Settings":
        """Ensure PostgreSQL URLs from Render/Heroku work with psycopg v3."""
        url = (self.database_url or "").strip()
        if url.startswith("postgres://"):
            url = "postgresql+psycopg://" + url[len("postgres://"):]
        elif url.startswith("postgresql://"):
            url = "postgresql+psycopg://" + url[len("postgresql://"):]
        self.database_url = url
        return self


settings = Settings()
