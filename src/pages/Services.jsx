import { useSeo } from '../hooks/useSeo'
import { useLang } from '../context/LanguageContext'
import { serviceCategories } from '../data/portfolioData'
import { getIcon } from '../utils/icons'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import ServiceCard from '../components/ServiceCard'
import CtaBand from '../components/CtaBand'

export default function Services() {
  useSeo('services', '/services')
  const { t, l } = useLang()
  return (
    <>
      <PageHeader title={t.services.title} lead={t.services.lead} />
      {serviceCategories.map((cat, i) => {
        const Icon = getIcon(cat.icon)
        const tone = i === 0 ? 'purple' : 'blue'
        return (
          <section key={cat.id} className={`section ${i % 2 ? 'section-alt' : ''}`} aria-labelledby={`cat-${cat.id}`}>
            <div className="wrap">
              <div className="mb-8 flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: tone === 'purple' ? 'linear-gradient(135deg,#7c3aed,#5b3df0)' : 'linear-gradient(135deg,#2f5bff,#2547d8)' }}>
                  <Icon size={28} aria-hidden="true" />
                </span>
                <div>
                  <h2 id={`cat-${cat.id}`} className="h-section">{l(cat.title)}</h2>
                  <p style={{ color: 'var(--muted)' }}>{l(cat.description)}</p>
                </div>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {cat.services.map((s, n) => (
                  <Reveal key={s.id} delay={n * 0.05}>
                    <ServiceCard service={s} tone={tone} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )
      })}
      <CtaBand title={t.services.ctaTitle} text={t.services.ctaText} />
    </>
  )
}
