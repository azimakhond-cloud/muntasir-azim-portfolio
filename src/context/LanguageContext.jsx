import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react'
import { ui } from '../data/portfolioData'

const LanguageContext = createContext(null)

function getInitialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'bn') return saved
  } catch {
    /* storage unavailable */
  }
  // First visit: Bengali browsers get Bangla, everyone else English.
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language || 'en']
  return prefs.some((l) => l?.toLowerCase().startsWith('bn')) ? 'bn' : 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Only a manual choice is saved, so detection never overrides it.
  const setLang = useCallback((next) => {
    setLangState(next)
    try {
      localStorage.setItem('lang', next)
    } catch {
      /* ignore */
    }
  }, [])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: ui[lang],
      // pick the current-language value from a { en, bn } object
      l: (obj) => (obj ? obj[lang] ?? obj.en ?? '' : ''),
    }),
    [lang, setLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLang = () => useContext(LanguageContext)
