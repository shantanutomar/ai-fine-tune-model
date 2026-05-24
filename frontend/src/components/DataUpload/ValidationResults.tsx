import { ValidationResponse } from '@/types/openai.types'
import { XCircle, AlertTriangle } from 'lucide-react'

interface ValidationResultsProps {
  validationResult: ValidationResponse
}

export default function ValidationResults({ validationResult }: ValidationResultsProps) {
  if (validationResult.errors.length === 0 && validationResult.warnings.length === 0) {
    return null
  }

  return (
    <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
        Issues Found
      </h3>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {/* Errors */}
        {validationResult.errors.map((error, idx) => (
          <div
            key={`error-${idx}`}
            className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800"
          >
            <div className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                {error.line_number && (
                  <div className="text-xs font-semibold text-red-800 dark:text-red-200 mb-1">
                    Line {error.line_number}
                  </div>
                )}
                <div className="text-sm text-red-900 dark:text-red-100 font-medium mb-1">
                  {error.error}
                </div>
                {error.suggestion && (
                  <div className="text-xs text-red-700 dark:text-red-300">
                    💡 {error.suggestion}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Warnings */}
        {validationResult.warnings.map((warning, idx) => (
          <div
            key={`warning-${idx}`}
            className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                {warning.line_number && (
                  <div className="text-xs font-semibold text-amber-800 dark:text-amber-200 mb-1">
                    Line {warning.line_number}
                  </div>
                )}
                <div className="text-sm text-amber-900 dark:text-amber-100 font-medium mb-1">
                  {warning.error}
                </div>
                {warning.suggestion && (
                  <div className="text-xs text-amber-700 dark:text-amber-300">
                    💡 {warning.suggestion}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
