import { Copy, Trash2, ExternalLink } from 'lucide-react'
import { toast } from 'sonner'

interface ModelCardProps {
  model: {
    id: string
    object: string
    created: number
    owned_by: string
  }
  onDelete: () => void
}

export default function ModelCard({ model, onDelete }: ModelCardProps) {
  const handleCopy = () => {
    navigator.clipboard.writeText(model.id)
    toast.success('Model ID copied to clipboard!')
  }

  const createdDate = new Date(model.created * 1000)
  const daysAgo = Math.floor((Date.now() - createdDate.getTime()) / (1000 * 60 * 60 * 24))

  return (
    <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gradient-primary text-white mb-2">
            Fine-Tuned
          </div>
          <h3 className="font-mono text-sm text-gray-900 dark:text-gray-100 break-all">
            {model.id}
          </h3>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Owner</span>
          <span className="text-gray-900 dark:text-gray-100 font-medium">{model.owned_by}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Created</span>
          <span className="text-gray-900 dark:text-gray-100 font-medium">
            {daysAgo === 0 ? 'Today' : `${daysAgo} days ago`}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Type</span>
          <span className="text-gray-900 dark:text-gray-100 font-medium">{model.object}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={handleCopy}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Copy className="w-4 h-4" />
          Copy ID
        </button>
        <button
          onClick={onDelete}
          className="px-3 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
