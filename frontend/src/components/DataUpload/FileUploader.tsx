import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { validateData, convertToJsonl, uploadFile } from '@/services/api'
import { ValidationResponse } from '@/types/openai.types'
import { toast } from 'sonner'
import { Upload, FileText, Download } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import DataValidator from './DataValidator'
import ValidationResults from './ValidationResults'

export default function FileUploader() {
  const [data, setData] = useState('')
  const [filename, setFilename] = useState('')
  const [validationResult, setValidationResult] = useState<ValidationResponse | null>(null)
  const [jsonlData, setJsonlData] = useState('')
  const [uploadedFileId, setUploadedFileId] = useState('')

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'application/json': ['.json'],
      'application/jsonl': ['.jsonl'],
      'text/plain': ['.txt'],
    },
    maxFiles: 1,
    onDrop: async (acceptedFiles) => {
      const file = acceptedFiles[0]
      if (file) {
        setFilename(file.name)
        const text = await file.text()
        setData(text)
        toast.success('File loaded successfully!')
      }
    },
  })

  const validateMutation = useMutation({
    mutationFn: validateData,
    onSuccess: (result: ValidationResponse) => {
      setValidationResult(result)
      if (result.is_valid) {
        toast.success('Data validation passed!')
      } else {
        toast.error(`Found ${result.errors.length} errors`)
      }
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Validation failed')
    },
  })

  const convertMutation = useMutation({
    mutationFn: convertToJsonl,
    onSuccess: (result: any) => {
      setJsonlData(result.jsonl_data)
      setData(result.jsonl_data)
      toast.success('Converted to JSONL format!')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Conversion failed')
    },
  })

  const uploadMutation = useMutation({
    mutationFn: uploadFile,
    onSuccess: (result: any) => {
      setUploadedFileId(result.file_id)
      toast.success(`File uploaded! ID: ${result.file_id}`)
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Upload failed')
    },
  })

  const handleValidate = () => {
    if (!data.trim()) {
      toast.error('Please load or paste some data first')
      return
    }

    validateMutation.mutate({
      filename: filename || 'data.jsonl',
      data,
    })
  }

  const handleConvert = () => {
    if (!data.trim()) {
      toast.error('Please load or paste some data first')
      return
    }

    convertMutation.mutate({
      filename: filename || 'data.json',
      data,
    })
  }

  const handleUpload = () => {
    if (!data.trim()) {
      toast.error('Please load or paste some data first')
      return
    }

    if (!validationResult?.is_valid) {
      toast.error('Please validate and fix errors before uploading')
      return
    }

    uploadMutation.mutate({
      filename: filename || 'training-data.jsonl',
      data,
    })
  }

  const handleDownloadJsonl = () => {
    const blob = new Blob([data], { type: 'application/jsonl' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename || 'training-data.jsonl'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success('Downloaded JSONL file!')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Upload className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          Upload & Validate Training Data
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Upload, validate, and format your training data for fine-tuning
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <div className="space-y-6">
          {/* Drag & Drop */}
          <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Upload File
            </h3>
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
                isDragActive
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                  : 'border-gray-300 dark:border-gray-600 hover:border-indigo-400 dark:hover:border-indigo-500'
              }`}
            >
              <input {...getInputProps()} />
              <FileText className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              {isDragActive ? (
                <p className="text-indigo-600 dark:text-indigo-400">Drop the file here...</p>
              ) : (
                <>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    Drag & drop a file here, or click to select
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    Supports JSON, JSONL, or TXT files
                  </p>
                </>
              )}
            </div>
            {filename && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Loaded: <span className="font-medium">{filename}</span>
              </p>
            )}
          </div>

          {/* Paste Data */}
          <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Or Paste Data
            </h3>
            <textarea
              value={data}
              onChange={(e) => setData(e.target.value)}
              placeholder="Paste your JSON or JSONL data here..."
              rows={10}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none font-mono text-xs"
            />
          </div>

          {/* Actions */}
          <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Actions
            </h3>
            <div className="space-y-3">
              <button
                onClick={handleConvert}
                disabled={convertMutation.isPending || !data.trim()}
                className="w-full py-2 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {convertMutation.isPending ? 'Converting...' : 'Convert JSON to JSONL'}
              </button>
              <button
                onClick={handleValidate}
                disabled={validateMutation.isPending || !data.trim()}
                className="w-full py-2 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {validateMutation.isPending ? 'Validating...' : 'Validate Data'}
              </button>
              <button
                onClick={handleDownloadJsonl}
                disabled={!data.trim()}
                className="w-full py-2 px-4 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download JSONL
              </button>
            </div>
          </div>
        </div>

        {/* Validation Results */}
        <div className="space-y-6">
          <DataValidator validationResult={validationResult} />
          {validationResult && (
            <ValidationResults validationResult={validationResult} />
          )}
        </div>
      </div>

      {/* Upload to OpenAI */}
      {validationResult?.is_valid && (
        <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Upload to OpenAI
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Your data is valid and ready to upload
              </p>
            </div>
            <button
              onClick={handleUpload}
              disabled={uploadMutation.isPending}
              className="px-6 py-3 bg-gradient-success text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploadMutation.isPending ? 'Uploading...' : 'Upload to OpenAI'}
            </button>
          </div>
          {uploadedFileId && (
            <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <p className="text-sm text-green-800 dark:text-green-200">
                <span className="font-semibold">File ID:</span> {uploadedFileId}
              </p>
              <p className="text-xs text-green-700 dark:text-green-300 mt-1">
                Save this ID to use when creating a fine-tuning job
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
