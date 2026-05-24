import { create } from 'zustand'

interface ThemeStore {
  isDarkMode: boolean
  toggleTheme: () => void
  setTheme: (isDark: boolean) => void
}

export const useThemeStore = create<ThemeStore>((set) => ({
  isDarkMode: false,
  toggleTheme: () =>
    set((state) => {
      const newTheme = !state.isDarkMode
      document.documentElement.classList.toggle('dark', newTheme)
      localStorage.setItem('theme-storage', JSON.stringify({ isDarkMode: newTheme }))
      return { isDarkMode: newTheme }
    }),
  setTheme: (isDark) => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('theme-storage', JSON.stringify({ isDarkMode: isDark }))
    set({ isDarkMode: isDark })
  },
}))
