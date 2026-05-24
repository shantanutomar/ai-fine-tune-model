import { TrainingExample } from '@/types/openai.types'
import { Loader2, FileJson } from 'lucide-react'

interface PreviewPanelProps {
  examples: TrainingExample[]
  isLoading: boolean
}

export default function PreviewPanel({ examples, isLoading }: PreviewPanelProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-gray-400">
        <Loader2 className="w-12 h-12 animate-spin mb-4" />
        <p className="text-sm">Generating training data...</p>
      </div>
    )
  }

  if (examples.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-gray-400">
        <FileJson className="w-12 h-12 mb-4" />
        <p className="text-sm">No examples generated yet</p>
        <p className="text-xs mt-2">Fill out the form and click generate</p>
      </div>
    )
  }

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto">
      {examples.map((example, idx) => (
        <div
          key={idx}
          className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Example {idx + 1}
            </span>
            <span className="text-xs text-gray-400 dark:text-gray-500">
              {example.messages.length} messages
            </span>
          </div>
          <div className="space-y-2">
            {example.messages.map((msg, msgIdx) => (
              <div
                key={msgIdx}
                className={`p-2 rounded text-sm ${
                  msg.role === 'system'
                    ? 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-900 dark:text-yellow-200'
                    : msg.role === 'user'
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-900 dark:text-blue-200'
                    : 'bg-green-50 dark:bg-green-900/20 text-green-900 dark:text-green-200'
                }`}
              >
                <div className="font-semibold text-xs mb-1 uppercase">{msg.role}</div>
                <div className="text-xs">{msg.content}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
