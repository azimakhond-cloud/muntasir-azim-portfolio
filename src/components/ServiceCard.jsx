import { getIcon } from '../utils/icons'
import { useLang } from '../context/LanguageContext'

const tones = {
  purple: 'linear-gradient(135deg, #7c3aed, #5b3df0)',
  blue: 'linear-gradient(135deg, #2f5bff, #2547d8)',
}

export default function ServiceCard({ service, tone = 'purple' }) {
  const { l } = useLang()
  const Icon = getIcon(service.icon)
  return (
    <article className="card h-full p-6 transition-transform duration-300 hover:-translate-y-1">
      <span className="grid h-12 w-12 place-items-center rounded-2xl text-white" style={{ background: tones[tone] }}>
        <Icon size={24} aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-xl font-semibold">{l(service.title)}</h3>
      <p className="mt-2" style={{ color: 'var(--muted)' }}>{l(service.description)}</p>
    </article>
  )
}
