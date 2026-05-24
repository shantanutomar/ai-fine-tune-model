from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.models.schemas import ModelInfo
from app.services.model_service import ModelService
from app.middleware.auth import verify_api_key

router = APIRouter()


@router.get("/list", response_model=List[ModelInfo])
async def list_models(api_key: str = Depends(verify_api_key)):
    """List all available models."""
    try:
        service = ModelService(api_key)
        models = await service.list_models()
        
        return [ModelInfo(**model) for model in models]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/fine-tuned", response_model=List[ModelInfo])
async def list_fine_tuned_models(api_key: str = Depends(verify_api_key)):
    """List only fine-tuned models."""
    try:
        service = ModelService(api_key)
        models = await service.list_fine_tuned_models()
        
        return [ModelInfo(**model) for model in models]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{model_id}", response_model=ModelInfo)
async def get_model(
    model_id: str,
    api_key: str = Depends(verify_api_key),
):
    """Get details of a specific model."""
    try:
        service = ModelService(api_key)
        model = await service.get_model(model_id)
        
        return ModelInfo(**model)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/{model_id}", response_model=dict)
async def delete_model(
    model_id: str,
    api_key: str = Depends(verify_api_key),
):
    """Delete a fine-tuned model."""
    try:
        service = ModelService(api_key)
        deleted = await service.delete_model(model_id)
        
        return {"deleted": deleted, "model_id": model_id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
