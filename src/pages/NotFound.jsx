import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSeo } from '../hooks/useSeo'
import { useLang } from '../context/LanguageContext'

export default function NotFound() {
  useSeo('notFound', '/404')
  const { t } = useLang()
  // Unknown URLs are served by the app fallback, so tell search engines not to index them.
  useEffect(() => {
    const m = document.createElement('meta')
    m.name = 'robots'
    m.content = 'noindex'
    document.head.appendChild(m)
    return () => m.remove()
  }, [])
  return (
    <section className="section">
      <div className="wrap grid justify-items-center gap-4 text-center">
        <p className="text-gradient font-bold" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(4rem, 14vw, 8rem)', lineHeight: 1 }}>404</p>
        <h1 className="h-section">{t.notFound.title}</h1>
        <p className="lead">{t.notFound.text}</p>
        <Link to="/" className="btn btn-primary mt-2">{t.notFound.back}</Link>
      </div>
    </section>
  )
}
