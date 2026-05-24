import { ValidationResponse } from '@/types/openai.types'
import { CheckCircle2, XCircle, AlertTriangle, Loader2 } from 'lucide-react'

interface DataValidatorProps {
  validationResult: ValidationResponse | null
}

export default function DataValidator({ validationResult }: DataValidatorProps) {
  if (!validationResult) {
    return (
      <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Validation Status
        </h3>
        <div className="flex flex-col items-center justify-center py-8 text-gray-400">
          <Loader2 className="w-12 h-12 mb-4" />
          <p className="text-sm">Upload data and click validate</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
        Validation Status
      </h3>

      {/* Status Badge */}
      <div className="mb-6">
        {validationResult.is_valid ? (
          <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
            <div>
              <div className="font-semibold text-green-900 dark:text-green-100">
                Validation Passed
              </div>
              <div className="text-sm text-green-700 dark:text-green-300">
                Your data is ready for fine-tuning
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
            <XCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
            <div>
              <div className="font-semibold text-red-900 dark:text-red-100">
                Validation Failed
              </div>
              <div className="text-sm text-red-700 dark:text-red-300">
                Please fix the errors before uploading
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {validationResult.total_lines}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Total Lines</div>
        </div>
        <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {validationResult.total_tokens?.toLocaleString() || 'N/A'}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Est. Tokens</div>
        </div>
        <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-red-600 dark:text-red-400">
            {validationResult.errors.length}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Errors</div>
        </div>
        <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
            {validationResult.warnings.length}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Warnings</div>
        </div>
      </div>
    </div>
  )
}
