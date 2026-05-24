from openai import OpenAI
from typing import List, Dict, Any, Optional


class FineTuneService:
    """Service for managing fine-tuning jobs."""
    
    def __init__(self, api_key: str):
        self.client = OpenAI(api_key=api_key)
    
    async def create_fine_tuning_job(
        self,
        training_file_id: str,
        model: str = "gpt-4o-mini-2024-07-18",
        validation_file_id: Optional[str] = None,
        hyperparameters: Optional[Dict[str, Any]] = None,
        suffix: Optional[str] = None,
    ) -> dict:
        """Create a new fine-tuning job."""
        params = {
            "training_file": training_file_id,
            "model": model,
        }
        
        if validation_file_id:
            params["validation_file"] = validation_file_id
        
        if hyperparameters:
            params["hyperparameters"] = hyperparameters
        
        if suffix:
            params["suffix"] = suffix
        
        job = self.client.fine_tuning.jobs.create(**params)
        
        return {
            "id": job.id,
            "model": job.model,
            "created_at": job.created_at,
            "finished_at": job.finished_at,
            "fine_tuned_model": job.fine_tuned_model,
            "status": job.status,
            "training_file": job.training_file,
            "validation_file": job.validation_file,
            "result_files": job.result_files or [],
            "trained_tokens": job.trained_tokens,
            "error": job.error.model_dump() if job.error else None,
        }
    
    async def get_fine_tuning_job(self, job_id: str) -> dict:
        """Get details of a specific fine-tuning job."""
        job = self.client.fine_tuning.jobs.retrieve(job_id)
        
        return {
            "id": job.id,
            "model": job.model,
            "created_at": job.created_at,
            "finished_at": job.finished_at,
            "fine_tuned_model": job.fine_tuned_model,
            "status": job.status,
            "training_file": job.training_file,
            "validation_file": job.validation_file,
            "result_files": job.result_files or [],
            "trained_tokens": job.trained_tokens,
            "error": job.error.model_dump() if job.error else None,
        }
    
    async def list_fine_tuning_jobs(self, limit: int = 20) -> List[dict]:
        """List all fine-tuning jobs."""
        response = self.client.fine_tuning.jobs.list(limit=limit)
        
        return [
            {
                "id": job.id,
                "model": job.model,
                "created_at": job.created_at,
                "finished_at": job.finished_at,
                "fine_tuned_model": job.fine_tuned_model,
                "status": job.status,
                "training_file": job.training_file,
                "validation_file": job.validation_file,
                "result_files": job.result_files or [],
                "trained_tokens": job.trained_tokens,
                "error": job.error.model_dump() if job.error else None,
            }
            for job in response.data
        ]
    
    async def cancel_fine_tuning_job(self, job_id: str) -> dict:
        """Cancel a fine-tuning job."""
        job = self.client.fine_tuning.jobs.cancel(job_id)
        
        return {
            "id": job.id,
            "status": job.status,
        }
    
    async def list_fine_tuning_events(self, job_id: str) -> List[dict]:
        """List events for a fine-tuning job."""
        response = self.client.fine_tuning.jobs.list_events(job_id)
        
        return [
            {
                "object": event.object,
                "created_at": event.created_at,
                "level": event.level,
                "message": event.message,
            }
            for event in response.data
        ]
