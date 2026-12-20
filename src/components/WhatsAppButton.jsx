import { WhatsappIcon } from './BrandIcons'
import { person } from '../data/portfolioData'
import { useLang } from '../context/LanguageContext'

export default function WhatsAppButton() {
  const { t } = useLang()
  return (
    <a
      href={person.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.common.whatsappFloat} ${t.common.opensNewTab}`}
      className="fixed bottom-5 left-5 z-40 grid h-14 w-14 place-items-center rounded-full text-white shadow-lg transition-transform hover:scale-105"
      style={{ background: '#1faa59', boxShadow: '0 10px 24px -8px rgba(31,170,89,.7)' }}
    >
      <WhatsappIcon width={28} height={28} />
    </a>
  )
}
