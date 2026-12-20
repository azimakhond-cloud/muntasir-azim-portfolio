import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import Reveal from './Reveal'
import { useLang } from '../context/LanguageContext'

export default function CtaBand({ title, text }) {
  const { t } = useLang()
  return (
    <section className="section">
      <div className="wrap">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] p-8 text-white sm:p-14" style={{ background: 'linear-gradient(120deg, #5b21b6, #2347d9)' }}>
            <div aria-hidden="true" className="absolute -right-16 -top-24 h-72 w-72 rounded-full" style={{ background: 'rgba(255,255,255,.12)' }} />
            <div className="relative max-w-2xl">
              <h2 className="h-section">{title}</h2>
              <p className="mt-3 text-lg" style={{ color: 'rgba(255,255,255,.88)' }}>{text}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/social-accounts" className="btn" style={{ background: '#fff', color: '#1a1a4e' }}>
                  <MessageCircle size={19} aria-hidden="true" />
                  {t.common.contactMe}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
