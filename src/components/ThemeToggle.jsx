import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLang } from '../context/LanguageContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLang()
  const dark = theme === 'dark'
  return (
    <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={dark ? t.theme.toLight : t.theme.toDark}>
      {dark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
    </button>
  )
}
