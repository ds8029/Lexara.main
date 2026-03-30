from pydantic import BaseModel
from datetime import datetime


class UpdateOut(BaseModel):
    id: int
    title: str
    jurisdiction: str
    summary: str | None = None
    risk_level: str | None = None
    source_url: str | None = None
    created_at: datetime

    class Config:
        from_attributes = True
