import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import LanguageSwitcher from './LanguageSwitcher'
import { useLang } from '../context/LanguageContext'
import { useBodyLock } from '../hooks/useBodyLock'

const links = [
  { to: '/', key: 'home', end: true },
  { to: '/about', key: 'about' },
  { to: '/services', key: 'services' },
  { to: '/projects', key: 'projects' },
  { to: '/social-accounts', key: 'social' },
  { to: '/faq', key: 'faq' },
]

const linkClass = ({ isActive }) =>
  `relative rounded-lg px-3 py-2 text-[0.95rem] font-medium transition-colors ${isActive ? 'nav-active' : 'nav-idle'}`

export default function Navbar() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const toggleRef = useRef(null)
  useBodyLock(open)

  useEffect(() => setOpen(false), [location.pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className="sticky top-0 z-50 transition-all"
      style={{
        background: scrolled || open ? 'color-mix(in srgb, var(--bg) 88%, transparent)' : 'transparent',
        backdropFilter: scrolled || open ? 'blur(14px)' : 'none',
        borderBottom: `1px solid ${scrolled || open ? 'var(--border)' : 'transparent'}`,
      }}
    >
      <style>{`
        .nav-idle { color: var(--muted); } .nav-idle:hover { color: var(--text); background: var(--surface-2); }
        .nav-active { color: var(--text); font-weight: 600; }
        .nav-active::after { content: ""; position: absolute; left: .75rem; right: .75rem; bottom: .2rem; height: 3px; border-radius: 3px; background: var(--grad); }
      `}</style>
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-3">
        <Logo />
        <nav aria-label={t.nav.main} className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {t.nav[l.key]}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            className="icon-btn lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={t.nav.main}
            className="lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ overflow: 'hidden', borderTop: '1px solid var(--border)' }}
          >
            <ul className="wrap m-0 flex list-none flex-col gap-1 py-3 pl-0">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end={l.end}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-lg font-medium ${isActive ? 'nav-active-m' : ''}`
                    }
                    style={({ isActive }) => ({
                      color: 'var(--text)',
                      background: isActive ? 'var(--surface-2)' : 'transparent',
                      borderLeft: isActive ? '4px solid var(--accent-1)' : '4px solid transparent',
                    })}
                  >
                    {t.nav[l.key]}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
