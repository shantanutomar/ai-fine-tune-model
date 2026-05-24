import { useState } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { listFineTunedModels, createChatCompletion } from '@/services/api'
import { ChatMessage as ChatMessageType } from '@/types/openai.types'
import { toast } from 'sonner'
import { MessageSquare, Send, Trash2, Loader2 } from 'lucide-react'
import ModelSelector from './ModelSelector'
import MessageList from './MessageList'

export default function ChatInterface() {
  const [selectedModel, setSelectedModel] = useState('gpt-4o-mini')
  const [messages, setMessages] = useState<ChatMessageType[]>([])
  const [input, setInput] = useState('')
  const [temperature, setTemperature] = useState(0.7)

  const { data: fineTunedModels } = useQuery({
    queryKey: ['fineTunedModels'],
    queryFn: listFineTunedModels,
  })

  const chatMutation = useMutation({
    mutationFn: createChatCompletion,
    onSuccess: (data: any) => {
      const assistantMessage: ChatMessageType = {
        role: 'assistant',
        content: data.choices[0].message.content,
      }
      setMessages((prev) => [...prev, assistantMessage])
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Failed to get response')
    },
  })

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: ChatMessageType = {
      role: 'user',
      content: input.trim(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')

    chatMutation.mutate({
      model: selectedModel,
      messages: [...messages, userMessage],
      temperature,
    })
  }

  const handleClear = () => {
    setMessages([])
    toast.success('Chat cleared')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const baseModels = [
    { id: 'gpt-4o-mini', name: 'GPT-4o Mini' },
    { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo' },
  ]

  const allModels = [
    ...baseModels,
    ...(fineTunedModels?.map((m: any) => ({ id: m.id, name: m.id })) || []),
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          Chat with Models
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Test your fine-tuned models or use base models
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Settings
            </h3>

            <ModelSelector
              models={allModels}
              selectedModel={selectedModel}
              onChange={setSelectedModel}
            />

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Temperature: {temperature}
              </label>
              <input
                type="range"
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                min={0}
                max={2}
                step={0.1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>Precise</span>
                <span>Creative</span>
              </div>
            </div>

            <button
              onClick={handleClear}
              disabled={messages.length === 0}
              className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Trash2 className="w-4 h-4" />
              Clear Chat
            </button>
          </div>

          {/* Token Usage */}
          {messages.length > 0 && (
            <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Session Info
              </h3>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <div className="flex justify-between">
                  <span>Messages:</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {messages.length}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-3">
          <div className="card-gradient rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 flex flex-col h-[600px]">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6">
              <MessageList messages={messages} isLoading={chatMutation.isPending} />
            </div>

            {/* Input */}
            <div className="border-t border-gray-200 dark:border-gray-700 p-4">
              <div className="flex gap-3">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
                  rows={2}
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                  disabled={chatMutation.isPending}
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || chatMutation.isPending}
                  className="px-6 py-3 bg-gradient-primary text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {chatMutation.isPending ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
