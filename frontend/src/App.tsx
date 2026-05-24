import { useEffect, useState } from 'react'
import { useApiKeyStore } from './store/apiKeyStore'
import { useThemeStore } from './store/themeStore'
import { setApiKey } from './services/api'
import ApiKeyInput from './components/ApiKeyInput'
import Dashboard from './components/Dashboard'
import { Moon, Sun } from 'lucide-react'

function App() {
  const { apiKey } = useApiKeyStore()
  const { isDarkMode, toggleTheme, setTheme } = useThemeStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Initialize theme on mount
    const isDark = localStorage.getItem('theme-storage')?.includes('true') || false
    setTheme(isDark)
  }, [setTheme])

  useEffect(() => {
    if (apiKey) {
      setApiKey(apiKey)
    }
  }, [apiKey])

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-950 transition-colors">
      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="fixed top-4 right-4 z-50 p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-200 dark:border-gray-700"
        aria-label="Toggle theme"
      >
        {isDarkMode ? (
          <Sun className="w-5 h-5 text-yellow-500" />
        ) : (
          <Moon className="w-5 h-5 text-gray-700" />
        )}
      </button>

      {!apiKey ? <ApiKeyInput /> : <Dashboard />}
    </div>
  )
}

export default App
