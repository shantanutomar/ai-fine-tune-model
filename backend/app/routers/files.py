from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from typing import List
from app.models.schemas import (
    FileUploadRequest,
    ValidationResponse,
    FileUploadResponse,
    ValidationError as ValidationErrorSchema,
)
from app.services.file_service import FileService
from app.middleware.auth import verify_api_key

router = APIRouter()


@router.post("/validate", response_model=ValidationResponse)
async def validate_training_data(
    request: FileUploadRequest,
    api_key: str = Depends(verify_api_key),
):
    """Validate training data in JSONL format."""
    try:
        service = FileService(api_key)
        is_valid, errors, warnings, total_lines, total_tokens = service.validate_training_data(
            request.data
        )
        
        return ValidationResponse(
            is_valid=is_valid,
            errors=errors,
            warnings=warnings,
            total_lines=total_lines,
            total_tokens=total_tokens,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/convert", response_model=dict)
async def convert_json_to_jsonl(
    request: FileUploadRequest,
    api_key: str = Depends(verify_api_key),
):
    """Convert JSON array to JSONL format."""
    try:
        service = FileService(api_key)
        jsonl_data = service.convert_json_to_jsonl(request.data)
        
        return {"jsonl_data": jsonl_data}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/upload", response_model=FileUploadResponse)
async def upload_file(
    request: FileUploadRequest,
    api_key: str = Depends(verify_api_key),
):
    """Upload a file to OpenAI."""
    try:
        service = FileService(api_key)
        result = await service.upload_file(request.filename, request.data)
        
        return FileUploadResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/list", response_model=List[FileUploadResponse])
async def list_files(api_key: str = Depends(verify_api_key)):
    """List all uploaded files."""
    try:
        service = FileService(api_key)
        files = await service.list_files()
        
        return [FileUploadResponse(**file) for file in files]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/{file_id}", response_model=dict)
async def delete_file(
    file_id: str,
    api_key: str = Depends(verify_api_key),
):
    """Delete a file from OpenAI."""
    try:
        service = FileService(api_key)
        deleted = await service.delete_file(file_id)
        
        return {"deleted": deleted, "file_id": file_id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
