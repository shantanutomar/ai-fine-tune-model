from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from enum import Enum


class TrainingFormat(str, Enum):
    CHAT_COMPLETION = "chat_completion"
    INSTRUCTION_FOLLOWING = "instruction_following"
    QA = "qa"


class DataGenerationRequest(BaseModel):
    context: str = Field(..., description="Context prompt for data generation")
    num_examples: int = Field(10, ge=10, le=100, description="Number of examples to generate")
    format: TrainingFormat = Field(TrainingFormat.CHAT_COMPLETION, description="Training data format")


class Message(BaseModel):
    role: str
    content: str


class TrainingExample(BaseModel):
    messages: List[Message]


class DataGenerationResponse(BaseModel):
    examples: List[TrainingExample]
    total_tokens: int
    estimated_cost: float


class FileUploadRequest(BaseModel):
    filename: str
    data: str = Field(..., description="JSON or JSONL data as string")


class ValidationError(BaseModel):
    line_number: Optional[int] = None
    error: str
    suggestion: Optional[str] = None


class ValidationResponse(BaseModel):
    is_valid: bool
    errors: List[ValidationError]
    warnings: List[ValidationError]
    total_lines: int
    total_tokens: Optional[int] = None


class FileUploadResponse(BaseModel):
    file_id: str
    filename: str
    bytes: int
    purpose: str
    status: str
    created_at: int


class FineTuningJobRequest(BaseModel):
    training_file_id: str
    model: str = "gpt-4o-mini-2024-07-18"
    validation_file_id: Optional[str] = None
    hyperparameters: Optional[Dict[str, Any]] = None
    suffix: Optional[str] = None


class FineTuningJobResponse(BaseModel):
    id: str
    model: str
    created_at: int
    finished_at: Optional[int] = None
    fine_tuned_model: Optional[str] = None
    status: str
    training_file: str
    validation_file: Optional[str] = None
    result_files: List[str] = []
    trained_tokens: Optional[int] = None
    error: Optional[Dict[str, Any]] = None


class ModelInfo(BaseModel):
    id: str
    object: str
    created: int
    owned_by: str


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    model: str
    messages: List[ChatMessage]
    temperature: float = 0.7
    max_tokens: Optional[int] = None
    stream: bool = False


class ChatResponse(BaseModel):
    id: str
    object: str
    created: int
    model: str
    choices: List[Dict[str, Any]]
    usage: Optional[Dict[str, int]] = None
