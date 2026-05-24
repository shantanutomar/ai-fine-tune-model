import { Cpu } from 'lucide-react'

interface Model {
  id: string
  name: string
}

interface ModelSelectorProps {
  models: Model[]
  selectedModel: string
  onChange: (modelId: string) => void
}

export default function ModelSelector({ models, selectedModel, onChange }: ModelSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        <Cpu className="w-4 h-4 inline mr-1" />
        Select Model
      </label>
      <select
        value={selectedModel}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
      >
        <optgroup label="Base Models">
          {models
            .filter((m) => !m.id.startsWith('ft:'))
            .map((model) => (
              <option key={model.id} value={model.id}>
                {model.name}
              </option>
            ))}
        </optgroup>
        {models.some((m) => m.id.startsWith('ft:')) && (
          <optgroup label="Fine-Tuned Models">
            {models
              .filter((m) => m.id.startsWith('ft:'))
              .map((model) => (
                <option key={model.id} value={model.id}>
                  {model.name}
                </option>
              ))}
          </optgroup>
        )}
      </select>
    </div>
  )
}
