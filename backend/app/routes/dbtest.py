from fastapi import APIRouter
from sqlalchemy import text
from app.db import engine

router = APIRouter()


@router.get("/db-test")
def db_test():
    try:
        with engine.connect() as conn:
            result = conn.execute(text("SELECT 1"))
            return {"db": "connected", "result": result.scalar()}
    except Exception as e:
        return {"error": str(e)}