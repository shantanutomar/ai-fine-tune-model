from fastapi import APIRouter, Depends, HTTPException
from app.models.schemas import DataGenerationRequest, DataGenerationResponse
from app.services.data_generator import DataGeneratorService
from app.middleware.auth import verify_api_key

router = APIRouter()


@router.post("/generate", response_model=DataGenerationResponse)
async def generate_training_data(
    request: DataGenerationRequest,
    api_key: str = Depends(verify_api_key),
):
    """Generate synthetic training data based on context."""
    try:
        service = DataGeneratorService(api_key)
        examples, total_tokens, estimated_cost = await service.generate_training_data(
            context=request.context,
            num_examples=request.num_examples,
            format=request.format,
        )
        
        return DataGenerationResponse(
            examples=examples,
            total_tokens=total_tokens,
            estimated_cost=estimated_cost,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
