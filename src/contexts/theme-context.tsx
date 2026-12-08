import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { toggleThemeWithDiagonal } from "@/lib/theme-transition"

type ThemeContextValue = {
  darkMode: boolean
  toggleTheme: () => Promise<void>
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function getInitialTheme() {
  if (typeof window === "undefined") return false
  return window.localStorage.getItem("ivora-theme") === "dark"
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(getInitialTheme)
  const [transitioning, setTransitioning] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode)
    document.documentElement.dataset.theme = darkMode ? "dark" : "light"
    window.localStorage.setItem("ivora-theme", darkMode ? "dark" : "light")
  }, [darkMode])

  const toggleTheme = useCallback(async () => {
    if (transitioning) return
    setTransitioning(true)
    try {
      await toggleThemeWithDiagonal(darkMode, setDarkMode)
    } finally {
      window.setTimeout(() => setTransitioning(false), 50)
    }
  }, [darkMode, transitioning])

  const value = useMemo(() => ({ darkMode, toggleTheme }), [darkMode, toggleTheme])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be used within ThemeProvider")
  return context
}
