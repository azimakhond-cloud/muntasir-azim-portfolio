import { useLang } from '../context/LanguageContext'

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLang()
  const options = [
    { code: 'en', label: 'EN', full: t.lang.en },
    { code: 'bn', label: 'বাং', full: t.lang.bn },
  ]
  return (
    <div role="group" aria-label={t.lang.label} className="inline-flex rounded-xl border p-0.5" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
      {options.map((o) => {
        const active = lang === o.code
        return (
          <button
            key={o.code}
            type="button"
            lang={o.code}
            aria-pressed={active}
            aria-label={o.full}
            onClick={() => setLang(o.code)}
            className="rounded-[10px] px-3 py-1.5 text-sm font-semibold transition-colors"
            style={active ? { background: 'var(--grad)', color: '#fff' } : { color: 'var(--text)' }}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
