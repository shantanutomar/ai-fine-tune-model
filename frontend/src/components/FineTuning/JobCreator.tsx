import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { createFineTuningJob } from '@/services/api'
import { toast } from 'sonner'
import { X, Loader2 } from 'lucide-react'

interface JobCreatorProps {
  files: any[]
  onClose: () => void
  onSuccess: () => void
}

export default function JobCreator({ files, onClose, onSuccess }: JobCreatorProps) {
  const [trainingFileId, setTrainingFileId] = useState('')
  const [model, setModel] = useState('gpt-3.5-turbo-0125')
  const [suffix, setSuffix] = useState('')
  const [nEpochs, setNEpochs] = useState(3)

  const createMutation = useMutation({
    mutationFn: createFineTuningJob,
    onSuccess: () => {
      toast.success('Fine-tuning job created successfully!')
      onSuccess()
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Failed to create job')
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!trainingFileId) {
      toast.error('Please select a training file')
      return
    }

    createMutation.mutate({
      training_file_id: trainingFileId,
      model,
      suffix: suffix || undefined,
      hyperparameters: {
        n_epochs: nEpochs,
      },
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="card-gradient rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Create Fine-Tuning Job
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Training File *
            </label>
            <select
              value={trainingFileId}
              onChange={(e) => setTrainingFileId(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              required
            >
              <option value="">Select a training file</option>
              {files
                .filter((f) => f.purpose === 'fine-tune')
                .map((file) => (
                  <option key={file.file_id} value={file.file_id}>
                    {file.filename} ({(file.bytes / 1024).toFixed(2)} KB)
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Base Model *
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            >
              <optgroup label="GPT-3.5 Turbo (Recommended)">
                <option value="gpt-3.5-turbo-0125">gpt-3.5-turbo-0125 (Latest)</option>
                <option value="gpt-3.5-turbo-1106">gpt-3.5-turbo-1106</option>
                <option value="gpt-3.5-turbo">gpt-3.5-turbo</option>
              </optgroup>
              <optgroup label="GPT-4">
                <option value="gpt-4-0613">gpt-4-0613</option>
              </optgroup>
              <optgroup label="GPT-4o Mini (May require higher tier)">
                <option value="gpt-4o-mini-2024-07-18">gpt-4o-mini-2024-07-18</option>
              </optgroup>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Model Suffix (Optional)
            </label>
            <input
              type="text"
              value={suffix}
              onChange={(e) => setSuffix(e.target.value)}
              placeholder="my-custom-model"
              maxLength={40}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Up to 40 characters. Will be added to the fine-tuned model name.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Number of Epochs: {nEpochs}
            </label>
            <input
              type="range"
              value={nEpochs}
              onChange={(e) => setNEpochs(Number(e.target.value))}
              min={1}
              max={10}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
              <span>1 epoch</span>
              <span>10 epochs</span>
            </div>
          </div>

          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <span className="font-semibold">Note:</span> Fine-tuning can take several minutes to
              hours depending on the size of your dataset. You'll be able to monitor progress in
              real-time.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createMutation.isPending || !trainingFileId}
              className="flex-1 py-3 px-4 bg-gradient-primary text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {createMutation.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Job'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
