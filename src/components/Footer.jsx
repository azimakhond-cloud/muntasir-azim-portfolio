import { Link } from 'react-router-dom'
import Logo from './Logo'
import { SocialIcon } from './BrandIcons'
import { socialLinks } from '../data/portfolioData'
import { useLang } from '../context/LanguageContext'

export default function Footer() {
  const { t, l } = useLang()
  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--surface)' }}>
      <div className="wrap flex flex-col items-center justify-between gap-5 py-8 sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <Logo />
          <p className="text-sm" style={{ color: 'var(--muted)' }}>
            © {new Date().getFullYear()} {l({ en: 'Muntasir Azim', bn: 'মুনতাসির আজিম' })}. {t.footer.rights}
          </p>
        </div>
        <ul className="m-0 flex list-none items-center gap-2 p-0" aria-label={t.footer.follow}>
          {socialLinks.map((s) => (
            <li key={s.id}>
              <a
                className="icon-btn"
                href={s.url}
                aria-label={`${l(s.label)}${s.external ? ' ' + t.common.opensNewTab : ''}`}
                {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <SocialIcon name={s.icon} width={19} height={19} size={19} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
