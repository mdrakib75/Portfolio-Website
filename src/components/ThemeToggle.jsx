import { FiMoon, FiSun } from 'react-icons/fi'
import useTheme from '../hooks/useTheme'

// Switches between the light and dark themes and remembers the choice.
export default function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`grid size-10 place-items-center rounded-md border border-line bg-surface text-ink transition-colors hover:border-signal hover:text-signal ${className}`}
    >
      {isDark ? <FiSun size={18} aria-hidden="true" /> : <FiMoon size={18} aria-hidden="true" />}
    </button>
  )
}
