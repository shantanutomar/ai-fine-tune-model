import { ChatMessage } from '@/types/openai.types'
import { User, Bot, Copy, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

interface MessageListProps {
  messages: ChatMessage[]
  isLoading: boolean
}

export default function MessageList({ messages, isLoading }: MessageListProps) {
  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content)
    toast.success('Message copied to clipboard!')
  }

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-400">
        <Bot className="w-16 h-16 mb-4" />
        <p className="text-lg font-medium">Start a conversation</p>
        <p className="text-sm mt-2">Type a message below to begin</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {messages.map((message, idx) => (
        <div
          key={idx}
          className={`flex gap-4 ${
            message.role === 'user' ? 'justify-end' : 'justify-start'
          }`}
        >
          {message.role === 'assistant' && (
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
          )}
          
          <div
            className={`max-w-[70%] rounded-2xl px-4 py-3 ${
              message.role === 'user'
                ? 'bg-gradient-primary text-white'
                : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700'
            }`}
          >
            <div className="text-sm whitespace-pre-wrap break-words">{message.content}</div>
            {message.role === 'assistant' && (
              <button
                onClick={() => handleCopy(message.content)}
                className="mt-2 text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 flex items-center gap-1"
              >
                <Copy className="w-3 h-3" />
                Copy
              </button>
            )}
          </div>

          {message.role === 'user' && (
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-accent flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
          )}
        </div>
      ))}

      {isLoading && (
        <div className="flex gap-4 justify-start">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl px-4 py-3">
            <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
          </div>
        </div>
      )}
    </div>
  )
}
