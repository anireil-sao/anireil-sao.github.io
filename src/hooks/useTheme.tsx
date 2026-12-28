import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { ThemeMode, ThemePreference } from '../types'

type ThemeContextValue = {
  theme: ThemeMode
  preference: ThemePreference
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)
const STORAGE_KEY = 'anireilsao.theme'

function getLocalMode(): ThemeMode {
  const hour = new Date().getHours()
  return hour >= 6 && hour < 19 ? 'day' : 'night'
}

function readInitialPreference(): ThemePreference {
  let stored: string | null = null
  try {
    stored = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }

  const preference: ThemePreference = stored === 'day' || stored === 'night' ? stored : 'auto'
  const initialTheme: ThemeMode = preference === 'auto' ? getLocalMode() : preference
  document.documentElement.dataset.theme = initialTheme
  document.documentElement.style.colorScheme = initialTheme === 'day' ? 'light' : 'dark'
  return preference
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<ThemePreference>(readInitialPreference)
  const [clockMode, setClockMode] = useState<ThemeMode>(getLocalMode)

  useEffect(() => {
    const update = () => setClockMode(getLocalMode())
    update()
    const id = window.setInterval(update, 60_000)
    return () => window.clearInterval(id)
  }, [])

  const theme = preference === 'auto' ? clockMode : preference

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme === 'day' ? 'light' : 'dark'
    try {
      window.localStorage.setItem(STORAGE_KEY, preference)
    } catch {
      // The current session still works when storage is disabled.
    }
  }, [theme, preference])

  const value = useMemo(() => ({
    theme,
    preference,
    toggleTheme: () => setPreference((current) => {
      const actual = current === 'auto' ? clockMode : current
      return actual === 'day' ? 'night' : 'day'
    }),
  }), [theme, preference, clockMode])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('useTheme must be used inside ThemeProvider')
  return value
}
