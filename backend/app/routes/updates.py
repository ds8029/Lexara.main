from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db import get_db
from app.models import Update

router = APIRouter(prefix="/updates", tags=["updates"])


@router.get("/")
def get_updates(db: Session = Depends(get_db)):
    updates = db.query(Update).order_by(Update.created_at.desc()).all()
    return updates


@router.post("/test")
def create_test_update(db: Session = Depends(get_db)):
    update = Update(
        title="Test Legislation Update",
        jurisdiction="Federal",
        summary="This is a test AI-generated summary.",
        risk_level="medium",
        source_url="https://example.com"
    )
    db.add(update)
    db.commit()
    db.refresh(update)

    return {"message": "Inserted", "id": update.id}