from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routers import contact, portfolio

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description="FastAPI backend serving portfolio data and contact inquiry handling for KALEEM.DEV.",
)

app.add_middleware(
    CORSMiddleware,
    # allow_origins=settings.allowed_origins,
    allow_origins=["https://mkalemdev.github.io", "http://localhost:3000"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "kaleem-dev-fastapi"}


app.include_router(portfolio.router, prefix=settings.api_prefix)
app.include_router(contact.router, prefix=settings.api_prefix)
