import { useSeo } from '../hooks/useSeo'
import { useLang } from '../context/LanguageContext'
import { faqs } from '../data/portfolioData'
import PageHeader from '../components/PageHeader'
import FaqAccordion from '../components/FaqAccordion'
import CtaBand from '../components/CtaBand'

export default function FAQ() {
  useSeo('faq', '/faq')
  const { t } = useLang()
  return (
    <>
      <PageHeader title={t.faq.title} lead={t.faq.lead} />
      <section className="section">
        <div className="wrap max-w-3xl">
          <FaqAccordion items={faqs} defaultOpen={faqs[0].id} />
        </div>
      </section>
      <CtaBand title={t.faq.stillTitle} text={t.faq.stillText} />
    </>
  )
}
