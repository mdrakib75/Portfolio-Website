import { useCallback, useEffect, useState } from 'react'

// The saved choice is applied in index.html before first paint; this hook keeps
// React in sync with it. `null` means "follow the system setting".
function getSavedPreference() {
  try {
    const saved = localStorage.getItem('theme')
    return saved === 'dark' || saved === 'light' ? saved : null
  } catch {
    return null
  }
}

function getSystemDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function applyTheme(theme) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'dark' ? '#0d151b' : '#f4f6f3')
}

export default function useTheme() {
  const [preference, setPreference] = useState(getSavedPreference)
  const [systemDark, setSystemDark] = useState(getSystemDark)

  const theme = preference ?? (systemDark ? 'dark' : 'light')

  // Track the system setting while the visitor has not made a choice.
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event) => setSystemDark(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  // Remember an explicit choice across visits.
  useEffect(() => {
    if (!preference) return
    try {
      localStorage.setItem('theme', preference)
    } catch {
      // Private mode or storage disabled: the theme still works for this visit.
    }
  }, [preference])

  const toggle = useCallback(() => {
    setPreference(theme === 'dark' ? 'light' : 'dark')
  }, [theme])

  return { theme, toggle }
}
