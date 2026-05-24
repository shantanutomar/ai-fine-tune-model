import { useState } from 'react'
import { useApiKeyStore } from '@/store/apiKeyStore'
import { clearApiKey } from '@/services/api'
import {
  Sparkles,
  Upload,
  Settings,
  MessageSquare,
  LogOut,
  Database,
  Cpu,
} from 'lucide-react'
import DataGenerator from './DataGeneration/DataGenerator'
import FileUploader from './DataUpload/FileUploader'
import JobList from './FineTuning/JobList'
import ModelList from './Models/ModelList'
import ChatInterface from './Chat/ChatInterface'

type Tab = 'generate' | 'upload' | 'jobs' | 'models' | 'chat'

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('generate')
  const { clearApiKey: clearStoreKey } = useApiKeyStore()

  const handleLogout = () => {
    clearApiKey()
    clearStoreKey()
  }

  const tabs = [
    { id: 'generate' as Tab, label: 'Generate Data', icon: Sparkles },
    { id: 'upload' as Tab, label: 'Upload & Validate', icon: Upload },
    { id: 'jobs' as Tab, label: 'Fine-Tuning Jobs', icon: Settings },
    { id: 'models' as Tab, label: 'Models', icon: Database },
    { id: 'chat' as Tab, label: 'Chat', icon: MessageSquare },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  OpenAI Fine-Tuning
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Train custom models
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'generate' && <DataGenerator />}
        {activeTab === 'upload' && <FileUploader />}
        {activeTab === 'jobs' && <JobList />}
        {activeTab === 'models' && <ModelList />}
        {activeTab === 'chat' && <ChatInterface />}
      </main>
    </div>
  )
}
