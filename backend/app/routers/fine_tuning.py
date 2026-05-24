from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.models.schemas import FineTuningJobRequest, FineTuningJobResponse
from app.services.fine_tune_service import FineTuneService
from app.middleware.auth import verify_api_key

router = APIRouter()


@router.post("/jobs", response_model=FineTuningJobResponse)
async def create_fine_tuning_job(
    request: FineTuningJobRequest,
    api_key: str = Depends(verify_api_key),
):
    """Create a new fine-tuning job."""
    try:
        service = FineTuneService(api_key)
        job = await service.create_fine_tuning_job(
            training_file_id=request.training_file_id,
            model=request.model,
            validation_file_id=request.validation_file_id,
            hyperparameters=request.hyperparameters,
            suffix=request.suffix,
        )
        
        return FineTuningJobResponse(**job)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/jobs/{job_id}", response_model=FineTuningJobResponse)
async def get_fine_tuning_job(
    job_id: str,
    api_key: str = Depends(verify_api_key),
):
    """Get details of a specific fine-tuning job."""
    try:
        service = FineTuneService(api_key)
        job = await service.get_fine_tuning_job(job_id)
        
        return FineTuningJobResponse(**job)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/jobs", response_model=List[FineTuningJobResponse])
async def list_fine_tuning_jobs(
    limit: int = 20,
    api_key: str = Depends(verify_api_key),
):
    """List all fine-tuning jobs."""
    try:
        service = FineTuneService(api_key)
        jobs = await service.list_fine_tuning_jobs(limit=limit)
        
        return [FineTuningJobResponse(**job) for job in jobs]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/jobs/{job_id}/cancel", response_model=dict)
async def cancel_fine_tuning_job(
    job_id: str,
    api_key: str = Depends(verify_api_key),
):
    """Cancel a fine-tuning job."""
    try:
        service = FineTuneService(api_key)
        result = await service.cancel_fine_tuning_job(job_id)
        
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/jobs/{job_id}/events", response_model=List[dict])
async def list_fine_tuning_events(
    job_id: str,
    api_key: str = Depends(verify_api_key),
):
    """List events for a fine-tuning job."""
    try:
        service = FineTuneService(api_key)
        events = await service.list_fine_tuning_events(job_id)
        
        return events
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
