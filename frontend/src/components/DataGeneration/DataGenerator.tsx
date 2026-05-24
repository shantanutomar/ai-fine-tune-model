import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { generateTrainingData } from '@/services/api'
import { TrainingExample, TrainingFormat } from '@/types/openai.types'
import { toast } from 'sonner'
import { Sparkles, Download, ArrowRight } from 'lucide-react'
import ContextForm from './ContextForm'
import PreviewPanel from './PreviewPanel'

export default function DataGenerator() {
  const [examples, setExamples] = useState<TrainingExample[]>([])
  const [totalTokens, setTotalTokens] = useState(0)
  const [estimatedCost, setEstimatedCost] = useState(0)

  const generateMutation = useMutation({
    mutationFn: generateTrainingData,
    onSuccess: (data) => {
      setExamples(data.examples)
      setTotalTokens(data.total_tokens)
      setEstimatedCost(data.estimated_cost)
      toast.success(`Generated ${data.examples.length} training examples!`)
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Failed to generate data')
    },
  })

  const handleGenerate = (context: string, numExamples: number, format: TrainingFormat) => {
    generateMutation.mutate({
      context,
      num_examples: numExamples,
      format,
    })
  }

  const handleDownload = () => {
    const jsonData = JSON.stringify(examples, null, 2)
    const blob = new Blob([jsonData], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `training-data-${Date.now()}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success('Downloaded training data!')
  }

  const handleDownloadJsonl = () => {
    const jsonlData = examples.map((ex) => JSON.stringify(ex)).join('\n')
    const blob = new Blob([jsonlData], { type: 'application/jsonl' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `training-data-${Date.now()}.jsonl`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success('Downloaded training data as JSONL!')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          Generate Training Data
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Use AI to generate synthetic training data based on your context
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <ContextForm
            onGenerate={handleGenerate}
            isLoading={generateMutation.isPending}
          />
        </div>

        {/* Preview */}
        <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Generated Examples
            </h3>
            {examples.length > 0 && (
              <div className="flex gap-2">
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  JSON
                </button>
                <button
                  onClick={handleDownloadJsonl}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  JSONL
                </button>
              </div>
            )}
          </div>

          {examples.length > 0 && (
            <div className="mb-4 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                    {examples.length}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Examples</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                    {totalTokens.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Tokens</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                    ${estimatedCost.toFixed(4)}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Cost</div>
                </div>
              </div>
            </div>
          )}

          <PreviewPanel examples={examples} isLoading={generateMutation.isPending} />
        </div>
      </div>

      {examples.length > 0 && (
        <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Next Steps
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Download your data or proceed to upload and validate
              </p>
            </div>
            <button
              className="flex items-center gap-2 px-6 py-3 bg-gradient-primary text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all"
              onClick={() => toast.info('Switch to Upload & Validate tab')}
            >
              Continue to Upload
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
