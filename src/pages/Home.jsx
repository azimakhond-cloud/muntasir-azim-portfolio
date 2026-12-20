import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { useLang } from '../context/LanguageContext'
import { faqs, person, projects, serviceCategories, strengths } from '../data/portfolioData'
import { getIcon } from '../utils/icons'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import ProjectGrid from '../components/ProjectGrid'
import ToolsGrid from '../components/ToolsGrid'
import FaqAccordion from '../components/FaqAccordion'
import CtaBand from '../components/CtaBand'
import { WhatsappIcon } from '../components/BrandIcons'

function Hero() {
  const { t, l } = useLang()
  return (
    <section className="relative overflow-hidden">
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap relative z-10 grid items-center gap-10 pb-16 pt-8 sm:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6 lg:pb-24">
        <div>
          <p className="text-lg font-medium" style={{ color: 'var(--muted)' }}>{t.home.greeting}</p>
          <h1 className="mt-1 font-bold" style={{ fontSize: 'clamp(2.8rem, 9vw, 6rem)' }}>
            {l(person.name)}
          </h1>
          <p className="mt-4 text-xl font-semibold sm:text-2xl text-gradient" style={{ fontFamily: 'var(--font-display)' }}>
            {l(person.title)}
          </p>
          <p className="lead mt-5">{t.home.heroLead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={person.whatsappUrl} target="_blank" rel="noopener noreferrer">
              <WhatsappIcon width={20} height={20} />
              {t.common.hireMe}
              <span className="sr-only"> {t.common.opensNewTab}</span>
            </a>
            <Link className="btn btn-ghost" to="/social-accounts">{t.common.contactMe}</Link>
            {person.cvUrl && (
              <a className="btn btn-ghost" href={person.cvUrl} download>
                <Download size={18} aria-hidden="true" />
                {t.common.downloadCv}
              </a>
            )}
          </div>
          <p className="chip mt-7"><MapPin size={15} aria-hidden="true" />{l(person.location)}</p>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-[26rem]"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 sm:translate-x-6 sm:translate-y-6" style={{ borderRadius: '999px 999px 32px 32px', background: 'var(--grad)', opacity: 0.9 }} />
          <div className="relative overflow-hidden" style={{ borderRadius: '999px 999px 32px 32px', border: '6px solid var(--bg)', boxShadow: 'var(--shadow)', aspectRatio: '4 / 5' }}>
            <img
              src={person.photo}
              alt={l(person.photoAlt)}
              width="900"
              height="900"
              fetchPriority="high"
              className="h-full w-full object-cover"
              style={{ objectPosition: '50% 20%' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Intro() {
  const { t } = useLang()
  return (
    <section className="section" aria-labelledby="intro-h">
      <div className="wrap grid items-start gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <Reveal><h2 id="intro-h" className="h-section">{t.home.introTitle}</h2></Reveal>
        <Reveal delay={0.08}>
          <p className="text-lg" style={{ color: 'var(--muted)' }}>{t.home.introText}</p>
          <Link to="/about" className="btn btn-ghost mt-2">
            {t.home.learnMore}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function Why() {
  const { t, l } = useLang()
  return (
    <section className="section section-alt" aria-labelledby="why-h">
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 id="why-h" className="h-section">{t.home.whyTitle}</h2>
          <p className="lead mt-3">{t.home.whyText}</p>
        </div>
        <ul className="m-0 list-none p-0">
          {strengths.map((s, i) => {
            const Icon = getIcon(s.icon)
            return (
              <li key={s.title.en} className="flex gap-4 py-5" style={{ borderTop: i === 0 ? 'none' : '1px solid var(--border)' }}>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl" style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--accent-1)' }}>
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{l(s.title)}</h3>
                  <p style={{ color: 'var(--muted)' }}>{l(s.text)}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function ServicesOverview() {
  const { t, l } = useLang()
  return (
    <section className="section" aria-labelledby="svc-h">
      <div className="wrap">
        <SectionHead
          title={<span id="svc-h">{t.home.servicesTitle}</span>}
          text={t.home.servicesText}
          action={<Link to="/services" className="btn btn-ghost">{t.common.viewAllServices}<ArrowRight size={18} aria-hidden="true" /></Link>}
        />
        <div className="grid gap-6 md:grid-cols-2">
          {serviceCategories.map((cat, i) => {
            const Icon = getIcon(cat.icon)
            return (
              <Reveal key={cat.id} delay={i * 0.08}>
                <article className="card h-full p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl text-white" style={{ background: i === 0 ? 'linear-gradient(135deg,#7c3aed,#5b3df0)' : 'linear-gradient(135deg,#2f5bff,#2547d8)' }}>
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold">{l(cat.title)}</h3>
                  <p className="mt-2" style={{ color: 'var(--muted)' }}>{l(cat.description)}</p>
                  <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0">
                    {cat.services.map((s) => <li key={s.id} className="chip">{l(s.title)}</li>)}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Featured() {
  const { t } = useLang()
  const featured = projects.filter((p) => p.featured)
  const list = (featured.length ? featured : projects).slice(0, 6)
  return (
    <section className="section section-alt" aria-labelledby="feat-h">
      <div className="wrap">
        <SectionHead
          title={<span id="feat-h">{t.home.featuredTitle}</span>}
          text={t.home.featuredText}
          action={<Link to="/projects" className="btn btn-ghost">{t.common.viewAllProjects}<ArrowRight size={18} aria-hidden="true" /></Link>}
        />
        <ProjectGrid projects={list} hasAnyProjects={projects.length > 0} />
      </div>
    </section>
  )
}

export default function Home() {
  useSeo('home', '/')
  const { t } = useLang()
  return (
    <>
      <Hero />
      <Intro />
      <Why />
      <ServicesOverview />
      <Featured />
      <section className="section" aria-labelledby="tools-h">
        <div className="wrap">
          <SectionHead title={<span id="tools-h">{t.home.toolsTitle}</span>} text={t.home.toolsText} />
          <Reveal><ToolsGrid /></Reveal>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="faqp-h">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 id="faqp-h" className="h-section">{t.home.faqTitle}</h2>
            <p className="lead mt-3">{t.home.faqText}</p>
            <Link to="/faq" className="btn btn-ghost mt-6">{t.home.allFaq}<ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <FaqAccordion items={faqs.slice(0, 3)} />
        </div>
      </section>
      <CtaBand title={t.home.ctaTitle} text={t.home.ctaText} />
    </>
  )
}
