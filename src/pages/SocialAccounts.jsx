import { ArrowUpRight } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { useLang } from '../context/LanguageContext'
import { socialLinks } from '../data/portfolioData'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import ContactForm from '../components/ContactForm'
import { SocialIcon } from '../components/BrandIcons'

export default function SocialAccounts() {
  useSeo('social', '/social-accounts')
  const { t, l } = useLang()
  return (
    <>
      <PageHeader title={t.social.title} lead={t.social.lead} />
      <section className="section">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div>
            <h2 className="h-section">{t.social.connectTitle}</h2>
            <ul className="m-0 mt-8 grid list-none gap-4 p-0">
              {socialLinks.map((s, i) => (
                <li key={s.id}>
                  <Reveal delay={i * 0.05}>
                    <a
                      href={s.url}
                      className="card group flex items-center gap-4 p-5 transition-all duration-300 hover:-translate-y-0.5"
                      style={{ color: 'inherit', textDecoration: 'none' }}
                      {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white" style={{ background: 'var(--grad)' }}>
                        <SocialIcon name={s.icon} width={24} height={24} size={24} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-lg font-semibold">{l(s.label)}</span>
                        <span className="block break-all text-sm font-medium" style={{ color: 'var(--accent-1)' }}>{s.handle}</span>
                        <span className="block text-sm" style={{ color: 'var(--muted)' }}>{l(s.description)}</span>
                      </span>
                      <ArrowUpRight size={22} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: 'var(--muted)' }} />
                      {s.external && <span className="sr-only">{t.common.opensNewTab}</span>}
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <Reveal>
            <div id="contact-form" className="card p-6 sm:p-8">
              <h2 className="text-2xl font-bold">{t.social.formTitle}</h2>
              <p className="mb-6 mt-2" style={{ color: 'var(--muted)' }}>{t.social.formText}</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
