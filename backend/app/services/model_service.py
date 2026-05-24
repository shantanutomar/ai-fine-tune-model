from openai import OpenAI
from typing import List


class ModelService:
    """Service for managing OpenAI models."""
    
    def __init__(self, api_key: str):
        self.client = OpenAI(api_key=api_key)
    
    async def list_models(self) -> List[dict]:
        """List all available models."""
        response = self.client.models.list()
        
        return [
            {
                "id": model.id,
                "object": model.object,
                "created": model.created,
                "owned_by": model.owned_by,
            }
            for model in response.data
        ]
    
    async def list_fine_tuned_models(self) -> List[dict]:
        """List only fine-tuned models."""
        all_models = await self.list_models()
        
        # Filter for fine-tuned models (they typically have 'ft:' prefix)
        fine_tuned = [
            model for model in all_models
            if model["id"].startswith("ft:")
        ]
        
        # Sort by creation date (newest first)
        fine_tuned.sort(key=lambda x: x["created"], reverse=True)
        
        return fine_tuned
    
    async def get_model(self, model_id: str) -> dict:
        """Get details of a specific model."""
        model = self.client.models.retrieve(model_id)
        
        return {
            "id": model.id,
            "object": model.object,
            "created": model.created,
            "owned_by": model.owned_by,
        }
    
    async def delete_model(self, model_id: str) -> bool:
        """Delete a fine-tuned model."""
        response = self.client.models.delete(model_id)
        return response.deleted
