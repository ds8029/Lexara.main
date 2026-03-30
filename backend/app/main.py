from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.db import Base, engine
from app.routes.health import router as health_router
from app.routes.updates import router as updates_router
from app.routes.dbtest import router as dbtest_router
from app import models

Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.API_NAME, version=settings.API_VERSION)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(updates_router)
app.include_router(dbtest_router)
