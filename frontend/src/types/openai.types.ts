export interface Message {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface TrainingExample {
  messages: Message[]
}

export enum TrainingFormat {
  CHAT_COMPLETION = 'chat_completion',
  INSTRUCTION_FOLLOWING = 'instruction_following',
  QA = 'qa',
}

export interface DataGenerationRequest {
  context: string
  num_examples: number
  format: TrainingFormat
}

export interface DataGenerationResponse {
  examples: TrainingExample[]
  total_tokens: number
  estimated_cost: number
}

export interface ValidationError {
  line_number?: number
  error: string
  suggestion?: string
}

export interface ValidationResponse {
  is_valid: boolean
  errors: ValidationError[]
  warnings: ValidationError[]
  total_lines: number
  total_tokens?: number
}

export interface FileUploadResponse {
  file_id: string
  filename: string
  bytes: number
  purpose: string
  status: string
  created_at: number
}

export interface FineTuningJobRequest {
  training_file_id: string
  model: string
  validation_file_id?: string
  hyperparameters?: Record<string, any>
  suffix?: string
}

export interface FineTuningJobResponse {
  id: string
  model: string
  created_at: number
  finished_at?: number
  fine_tuned_model?: string
  status: string
  training_file: string
  validation_file?: string
  result_files: string[]
  trained_tokens?: number
  error?: Record<string, any>
}

export interface ModelInfo {
  id: string
  object: string
  created: number
  owned_by: string
}

export interface ChatMessage {
  role: string
  content: string
}

export interface ChatRequest {
  model: string
  messages: ChatMessage[]
  temperature?: number
  max_tokens?: number
  stream?: boolean
}

export interface ChatResponse {
  id: string
  object: string
  created: number
  model: string
  choices: Array<{
    index: number
    message: ChatMessage
    finish_reason: string
  }>
  usage?: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
}
