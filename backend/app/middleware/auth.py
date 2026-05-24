from fastapi import Header, HTTPException, status
from typing import Optional


async def verify_api_key(x_api_key: Optional[str] = Header(None)) -> str:
    """
    Middleware to verify OpenAI API key from request headers.
    The API key is passed from the frontend and not stored on the backend.
    """
    if not x_api_key:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="OpenAI API key is required. Please provide it in the X-API-Key header.",
        )
    
    if not x_api_key.startswith("sk-"):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid OpenAI API key format. API keys should start with 'sk-'.",
        )
    
    return x_api_key
