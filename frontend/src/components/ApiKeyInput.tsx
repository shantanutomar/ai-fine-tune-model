import { useState } from 'react'
import { useApiKeyStore } from '@/store/apiKeyStore'
import { Key, Lock, AlertCircle } from 'lucide-react'
import { toast } from 'sonner'

export default function ApiKeyInput() {
  const [input, setInput] = useState('')
  const [showKey, setShowKey] = useState(false)
  const { setApiKey } = useApiKeyStore()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!input.trim()) {
      toast.error('Please enter an API key')
      return
    }

    if (!input.startsWith('sk-')) {
      toast.error('Invalid API key format. Keys should start with "sk-"')
      return
    }

    setApiKey(input.trim())
    toast.success('API key set successfully!')
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-primary mb-4">
            <Key className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-2">
            OpenAI Fine-Tuning Platform
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Enter your OpenAI API key to get started
          </p>
        </div>

        {/* API Key Form */}
        <div className="card-gradient rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="apiKey"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                OpenAI API Key
              </label>
              <div className="relative">
                <input
                  id="apiKey"
                  type={showKey ? 'text' : 'password'}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="sk-..."
                  className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <Lock className="w-5 h-5" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-gradient-primary text-white font-medium rounded-lg hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200"
            >
              Continue
            </button>
          </form>

          {/* Security Notice */}
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800 dark:text-blue-200">
                <p className="font-medium mb-1">Your API key is secure</p>
                <p className="text-blue-700 dark:text-blue-300">
                  Your API key is stored only in memory and is never logged or persisted. 
                  It's transmitted securely over HTTPS to our backend.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>
            Don't have an API key?{' '}
            <a
              href="https://platform.openai.com/api-keys"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Get one from OpenAI
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
