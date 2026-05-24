from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from app.models.schemas import ChatRequest, ChatResponse
from app.services.chat_service import ChatService
from app.middleware.auth import verify_api_key

router = APIRouter()


@router.post("/completions", response_model=ChatResponse)
async def create_chat_completion(
    request: ChatRequest,
    api_key: str = Depends(verify_api_key),
):
    """Create a chat completion."""
    try:
        service = ChatService(api_key)
        
        if request.stream:
            async def generate():
                async for chunk in service.stream_chat_completion(
                    model=request.model,
                    messages=[msg.model_dump() for msg in request.messages],
                    temperature=request.temperature,
                    max_tokens=request.max_tokens,
                ):
                    yield chunk
            
            return StreamingResponse(
                generate(),
                media_type="text/event-stream",
            )
        
        result = await service.create_chat_completion(
            model=request.model,
            messages=[msg.model_dump() for msg in request.messages],
            temperature=request.temperature,
            max_tokens=request.max_tokens,
        )
        
        return ChatResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
