from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

from app.routers import data_generation, files, fine_tuning, models, chat

load_dotenv()

app = FastAPI(
    title="OpenAI Fine-Tuning Platform API",
    description="API for fine-tuning OpenAI models with synthetic data generation",
    version="1.0.0",
)

cors_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(data_generation.router, prefix="/api/data", tags=["Data Generation"])
app.include_router(files.router, prefix="/api/files", tags=["Files"])
app.include_router(fine_tuning.router, prefix="/api/fine-tuning", tags=["Fine-Tuning"])
app.include_router(models.router, prefix="/api/models", tags=["Models"])
app.include_router(chat.router, prefix="/api/chat", tags=["Chat"])


@app.get("/")
async def root():
    return {
        "message": "OpenAI Fine-Tuning Platform API",
        "version": "1.0.0",
        "docs": "/docs",
    }


@app.get("/health")
async def health():
    return {"status": "healthy"}
