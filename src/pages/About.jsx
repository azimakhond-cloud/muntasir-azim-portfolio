import { useSeo } from '../hooks/useSeo'
import { useLang } from '../context/LanguageContext'
import { bio, education, interests, person } from '../data/portfolioData'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import { MapPin } from 'lucide-react'

export default function About() {
  useSeo('about', '/about')
  const { t, l } = useLang()
  return (
    <>
      <PageHeader title={t.about.title} lead={t.about.lead} />

      <section className="section">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28">
            <div className="card overflow-hidden">
              <img
                src={person.photo}
                alt={l(person.photoAlt)}
                width="900"
                height="900"
                loading="lazy"
                className="aspect-square w-full object-cover"
                style={{ objectPosition: '50% 20%' }}
              />
              <dl className="m-0 grid gap-4 p-6">
                <h2 className="text-lg font-semibold">{t.about.factsTitle}</h2>
                {[
                  [t.about.name, l(person.name)],
                  [t.about.role, l(person.title)],
                  [t.about.location, l(person.location)],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sm font-semibold" style={{ color: 'var(--accent-1)' }}>{k}</dt>
                    <dd className="m-0 flex items-start gap-1.5">
                      {k === t.about.location && <MapPin size={16} className="mt-1.5 shrink-0" aria-hidden="true" />}
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="grid gap-12">
            <Reveal>
              <div className="grid gap-4 text-lg" style={{ color: 'var(--muted)' }}>
                {bio.paragraphs.map((p, i) => (
                  <p key={i}>{l(p)}</p>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <h2 className="text-2xl font-bold">{t.about.educationTitle}</h2>
              {/* A real sequence in time, so a timeline fits here */}
              <ol className="m-0 mt-6 list-none p-0" style={{ borderLeft: '2px solid var(--border)' }}>
                {education.map((e) => (
                  <li key={e.level.en} className="relative pb-6 pl-6 last:pb-0">
                    <span aria-hidden="true" className="absolute -left-[7px] top-2 h-3 w-3 rounded-full" style={{ background: 'var(--grad)' }} />
                    <p className="text-sm font-semibold" style={{ color: 'var(--accent-1)' }}>{l(e.year)}</p>
                    <p className="text-lg font-semibold">{l(e.level)}</p>
                    {l(e.institution) && <p style={{ color: 'var(--muted)' }}>{l(e.institution)}</p>}
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal>
              <h2 className="text-2xl font-bold">{t.about.journeyTitle}</h2>
              <p className="mt-3 text-lg" style={{ color: 'var(--muted)' }}>{t.about.journeyText}</p>
            </Reveal>

            <Reveal>
              <h2 className="text-2xl font-bold">{t.about.interestsTitle}</h2>
              <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
                {interests.map((i) => <li key={i.en} className="chip">{l(i)}</li>)}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand title={t.about.ctaText} text={t.home.ctaText} />
    </>
  )
}
