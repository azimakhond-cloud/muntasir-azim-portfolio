import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'

export default function Logo({ onClick }) {
  const { lang, t } = useLang()
  // Same typographic logo in both languages; Bangla shows the Bangla spelling.
  const first = lang === 'bn' ? 'মুনতাসির' : 'Muntasir'
  const last = lang === 'bn' ? 'আজিম' : 'Azim'
  return (
    <Link to="/" onClick={onClick} aria-label={t.brandAria} className="logo-mark inline-flex items-baseline" style={{ color: 'var(--text)', textDecoration: 'none' }}>
      <span style={{ fontWeight: 800 }}>{first}</span>
      <span style={{ fontWeight: 400, marginLeft: '.28em' }}>{last}</span>
      <span aria-hidden="true" className="ml-0.5 inline-block h-2 w-2 rounded-full" style={{ background: 'var(--grad)' }} />
    </Link>
  )
}
