import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const setApiKey = (apiKey: string) => {
  apiClient.defaults.headers.common['X-API-Key'] = apiKey
}

export const clearApiKey = () => {
  delete apiClient.defaults.headers.common['X-API-Key']
}

// Data Generation
export const generateTrainingData = async (data: any) => {
  const response = await apiClient.post('/api/data/generate', data)
  return response.data
}

// File Operations
export const validateData = async (data: any) => {
  const response = await apiClient.post('/api/files/validate', data)
  return response.data
}

export const convertToJsonl = async (data: any) => {
  const response = await apiClient.post('/api/files/convert', data)
  return response.data
}

export const uploadFile = async (data: any) => {
  const response = await apiClient.post('/api/files/upload', data)
  return response.data
}

export const listFiles = async () => {
  const response = await apiClient.get('/api/files/list')
  return response.data
}

export const deleteFile = async (fileId: string) => {
  const response = await apiClient.delete(`/api/files/${fileId}`)
  return response.data
}

// Fine-Tuning
export const createFineTuningJob = async (data: any) => {
  const response = await apiClient.post('/api/fine-tuning/jobs', data)
  return response.data
}

export const getFineTuningJob = async (jobId: string) => {
  const response = await apiClient.get(`/api/fine-tuning/jobs/${jobId}`)
  return response.data
}

export const listFineTuningJobs = async (limit: number = 20) => {
  const response = await apiClient.get(`/api/fine-tuning/jobs?limit=${limit}`)
  return response.data
}

export const cancelFineTuningJob = async (jobId: string) => {
  const response = await apiClient.post(`/api/fine-tuning/jobs/${jobId}/cancel`)
  return response.data
}

export const listFineTuningEvents = async (jobId: string) => {
  const response = await apiClient.get(`/api/fine-tuning/jobs/${jobId}/events`)
  return response.data
}

// Models
export const listModels = async () => {
  const response = await apiClient.get('/api/models/list')
  return response.data
}

export const listFineTunedModels = async () => {
  const response = await apiClient.get('/api/models/fine-tuned')
  return response.data
}

export const getModel = async (modelId: string) => {
  const response = await apiClient.get(`/api/models/${modelId}`)
  return response.data
}

export const deleteModel = async (modelId: string) => {
  const response = await apiClient.delete(`/api/models/${modelId}`)
  return response.data
}

// Chat
export const createChatCompletion = async (data: any) => {
  const response = await apiClient.post('/api/chat/completions', data)
  return response.data
}
