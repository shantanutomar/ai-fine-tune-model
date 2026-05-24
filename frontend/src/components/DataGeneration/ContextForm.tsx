import { useState } from 'react'
import { TrainingFormat } from '@/types/openai.types'
import { Loader2, Zap } from 'lucide-react'

interface ContextFormProps {
  onGenerate: (context: string, numExamples: number, format: TrainingFormat) => void
  isLoading: boolean
}

export default function ContextForm({ onGenerate, isLoading }: ContextFormProps) {
  const [context, setContext] = useState('')
  const [numExamples, setNumExamples] = useState(10)
  const [format, setFormat] = useState<TrainingFormat>(TrainingFormat.CHAT_COMPLETION)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (context.trim()) {
      onGenerate(context, numExamples, format)
    }
  }

  const examples = [
    'Generate Q&A about English movies in the 1980s',
    'Create customer support conversations for a tech product',
    'Generate code explanations for Python programming',
    'Create recipes and cooking instructions',
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Context Prompt
        </label>
        <textarea
          value={context}
          onChange={(e) => setContext(e.target.value)}
          placeholder="Describe what kind of training data you want to generate..."
          rows={6}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
          required
        />
        <div className="mt-2 space-y-1">
          <p className="text-xs text-gray-500 dark:text-gray-400">Examples:</p>
          {examples.map((ex, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setContext(ex)}
              className="block text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Number of Examples
        </label>
        <input
          type="number"
          value={numExamples}
          onChange={(e) => setNumExamples(Number(e.target.value))}
          min={10}
          max={100}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
        />
        <input
          type="range"
          value={numExamples}
          onChange={(e) => setNumExamples(Number(e.target.value))}
          min={10}
          max={100}
          step={5}
          className="w-full mt-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Training Format
        </label>
        <select
          value={format}
          onChange={(e) => setFormat(e.target.value as TrainingFormat)}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
        >
          <option value={TrainingFormat.CHAT_COMPLETION}>Chat Completion</option>
          <option value={TrainingFormat.INSTRUCTION_FOLLOWING}>Instruction Following</option>
          <option value={TrainingFormat.QA}>Q&A</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={isLoading || !context.trim()}
        className="w-full py-3 px-4 bg-gradient-primary text-white font-medium rounded-lg hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Zap className="w-5 h-5" />
            Generate Training Data
          </>
        )}
      </button>
    </form>
  )
}
