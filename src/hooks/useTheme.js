import { useState, useEffect } from 'react'

/**
 * Single source of truth for the light/dark choice.
 * Writes `data-theme` on <html>, which is what the token layer in
 * index.css keys off. Shared by every route so navigating between
 * them cannot desync the theme.
 */
export function useTheme() {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('theme')
    if (stored) return stored === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return [isDark, setIsDark]
}
