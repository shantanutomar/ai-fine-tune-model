from openai import OpenAI
from typing import List, Tuple
import json
import io
from app.models.schemas import ValidationError, TrainingExample


class FileService:
    """Service for file operations including validation and upload."""
    
    def __init__(self, api_key: str):
        self.client = OpenAI(api_key=api_key)
    
    def validate_training_data(self, data: str) -> Tuple[bool, List[ValidationError], List[ValidationError], int, int]:
        """
        Validate training data in JSONL format.
        Returns: (is_valid, errors, warnings, total_lines, total_tokens)
        """
        errors = []
        warnings = []
        total_tokens = 0
        lines = data.strip().split('\n')
        total_lines = len(lines)
        
        for line_num, line in enumerate(lines, 1):
            if not line.strip():
                warnings.append(ValidationError(
                    line_number=line_num,
                    error="Empty line",
                    suggestion="Remove empty lines"
                ))
                continue
            
            # Check if valid JSON
            try:
                obj = json.loads(line)
            except json.JSONDecodeError as e:
                errors.append(ValidationError(
                    line_number=line_num,
                    error=f"Invalid JSON: {str(e)}",
                    suggestion="Ensure each line is valid JSON"
                ))
                continue
            
            # Check required fields
            if "messages" not in obj:
                errors.append(ValidationError(
                    line_number=line_num,
                    error="Missing 'messages' field",
                    suggestion="Each example must have a 'messages' array"
                ))
                continue
            
            messages = obj["messages"]
            if not isinstance(messages, list):
                errors.append(ValidationError(
                    line_number=line_num,
                    error="'messages' must be an array",
                    suggestion="Ensure 'messages' is an array of message objects"
                ))
                continue
            
            if len(messages) < 2:
                warnings.append(ValidationError(
                    line_number=line_num,
                    error="Less than 2 messages",
                    suggestion="Training examples should have at least 2 messages"
                ))
            
            # Validate each message
            for msg_idx, msg in enumerate(messages):
                if not isinstance(msg, dict):
                    errors.append(ValidationError(
                        line_number=line_num,
                        error=f"Message {msg_idx + 1} is not an object",
                        suggestion="Each message must be an object with 'role' and 'content'"
                    ))
                    continue
                
                if "role" not in msg or "content" not in msg:
                    errors.append(ValidationError(
                        line_number=line_num,
                        error=f"Message {msg_idx + 1} missing 'role' or 'content'",
                        suggestion="Each message must have both 'role' and 'content' fields"
                    ))
                    continue
                
                if msg["role"] not in ["system", "user", "assistant"]:
                    errors.append(ValidationError(
                        line_number=line_num,
                        error=f"Message {msg_idx + 1} has invalid role: {msg['role']}",
                        suggestion="Role must be 'system', 'user', or 'assistant'"
                    ))
                
                # Rough token estimation (1 token ≈ 4 chars)
                total_tokens += len(str(msg.get("content", ""))) // 4
        
        is_valid = len(errors) == 0
        return is_valid, errors, warnings, total_lines, total_tokens
    
    def convert_json_to_jsonl(self, data: str) -> str:
        """Convert JSON array to JSONL format."""
        try:
            json_data = json.loads(data)
            if not isinstance(json_data, list):
                raise ValueError("Data must be an array of training examples")
            
            jsonl_lines = [json.dumps(item) for item in json_data]
            return '\n'.join(jsonl_lines)
        except json.JSONDecodeError as e:
            raise ValueError(f"Invalid JSON: {str(e)}")
    
    async def upload_file(self, filename: str, content: str, purpose: str = "fine-tune") -> dict:
        """Upload a file to OpenAI."""
        file_bytes = content.encode('utf-8')
        file_obj = io.BytesIO(file_bytes)
        file_obj.name = filename
        
        response = self.client.files.create(
            file=file_obj,
            purpose=purpose
        )
        
        return {
            "file_id": response.id,
            "filename": response.filename,
            "bytes": response.bytes,
            "purpose": response.purpose,
            "status": response.status,
            "created_at": response.created_at,
        }
    
    async def list_files(self) -> List[dict]:
        """List all files uploaded to OpenAI."""
        response = self.client.files.list()
        return [
            {
                "file_id": file.id,
                "filename": file.filename,
                "bytes": file.bytes,
                "purpose": file.purpose,
                "status": file.status,
                "created_at": file.created_at,
            }
            for file in response.data
        ]
    
    async def delete_file(self, file_id: str) -> bool:
        """Delete a file from OpenAI."""
        response = self.client.files.delete(file_id)
        return response.deleted
