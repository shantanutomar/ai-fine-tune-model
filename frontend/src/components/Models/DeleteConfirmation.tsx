import { useMutation } from '@tanstack/react-query'
import { deleteModel } from '@/services/api'
import { toast } from 'sonner'
import { X, AlertTriangle, Loader2 } from 'lucide-react'

interface DeleteConfirmationProps {
  modelId: string
  onClose: () => void
  onSuccess: () => void
}

export default function DeleteConfirmation({
  modelId,
  onClose,
  onSuccess,
}: DeleteConfirmationProps) {
  const deleteMutation = useMutation({
    mutationFn: () => deleteModel(modelId),
    onSuccess: () => {
      toast.success('Model deleted successfully!')
      onSuccess()
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Failed to delete model')
    },
  })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="card-gradient rounded-2xl shadow-2xl max-w-md w-full border border-gray-200 dark:border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Delete Model
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0">
              <AlertTriangle className="w-12 h-12 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Are you sure?
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                This will permanently delete the fine-tuned model. This action cannot be undone.
              </p>
              <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg mt-4">
                <p className="text-xs font-mono text-gray-900 dark:text-gray-100 break-all">
                  {modelId}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={deleteMutation.isPending}
              className="flex-1 py-3 px-4 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => deleteMutation.mutate()}
              disabled={deleteMutation.isPending}
              className="flex-1 py-3 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {deleteMutation.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Deleting...
                </>
              ) : (
                'Delete Model'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
