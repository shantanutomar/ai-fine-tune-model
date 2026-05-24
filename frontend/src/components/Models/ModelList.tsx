import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { listFineTunedModels } from '@/services/api'
import { Database, RefreshCw } from 'lucide-react'
import ModelCard from './ModelCard'
import DeleteConfirmation from './DeleteConfirmation'

export default function ModelList() {
  const [modelToDelete, setModelToDelete] = useState<string | null>(null)

  const { data: models, isLoading, refetch } = useQuery({
    queryKey: ['fineTunedModels'],
    queryFn: listFineTunedModels,
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Database className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            Fine-Tuned Models
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage and test your fine-tuned models
          </p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {/* Model Cards */}
      {isLoading ? (
        <div className="flex items-center justify-center p-12">
          <RefreshCw className="w-8 h-8 animate-spin text-indigo-600" />
        </div>
      ) : models && models.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {models.slice(0, 5).map((model: any) => (
            <ModelCard
              key={model.id}
              model={model}
              onDelete={() => setModelToDelete(model.id)}
            />
          ))}
        </div>
      ) : (
        <div className="card-gradient rounded-xl shadow-lg p-12 border border-gray-200 dark:border-gray-700 text-center">
          <Database className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
            No Fine-Tuned Models Yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Create a fine-tuning job to train your first model
          </p>
        </div>
      )}

      {/* Info Card */}
      {models && models.length > 5 && (
        <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 text-amber-600 dark:text-amber-400">
            <Database className="w-5 h-5" />
            <p className="text-sm">
              Showing the 5 most recent models. You have {models.length} total fine-tuned models.
            </p>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {modelToDelete && (
        <DeleteConfirmation
          modelId={modelToDelete}
          onClose={() => setModelToDelete(null)}
          onSuccess={() => {
            setModelToDelete(null)
            refetch()
          }}
        />
      )}
    </div>
  )
}
