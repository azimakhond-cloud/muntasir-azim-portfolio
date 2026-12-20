import { ImageOff, Maximize2, Star } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { getCategoryLabel, getSubcategoryLabel } from '../utils/projects'

export default function ProjectCard({ project, onOpen }) {
  const { t, l, lang } = useLang()
  const title = l(project.title)
  return (
    <button
      type="button"
      onClick={() => onOpen(project, document.activeElement)}
      className="project-card card group block w-full overflow-hidden text-left transition-all duration-300 hover:-translate-y-1"
      style={{ padding: 0, cursor: 'pointer', color: 'inherit' }}
      aria-haspopup="dialog"
      aria-label={`${t.projects.view}: ${title}`}
    >
      <span className="relative block overflow-hidden" style={{ aspectRatio: '4 / 3', background: 'var(--surface-2)' }}>
        {project.image ? (
          <img
            src={project.image}
            alt={l(project.imageAlt) || title}
            width="800"
            height="600"
            loading="lazy"
            decoding="async"
            className={`h-full w-full ${project.imageFit === 'contain' ? 'object-contain p-2 sm:p-3' : 'object-cover'} transition-transform duration-500 group-hover:scale-[1.02]`}
          />
        ) : (
          <span className="grid h-full w-full place-items-center" style={{ color: 'var(--muted)' }}>
            <ImageOff size={36} aria-hidden="true" />
          </span>
        )}
        {project.featured && (
          <span className="chip absolute left-3 top-3" style={{ background: 'var(--surface)', fontWeight: 600 }}>
            <Star size={14} aria-hidden="true" fill="currentColor" style={{ color: 'var(--accent-1)' }} />
            {t.projects.featured}
          </span>
        )}
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{ background: 'var(--grad)' }}
        >
          <Maximize2 size={17} />
        </span>
      </span>
      <span className="block p-5">
        <span className="block text-sm font-medium" style={{ color: 'var(--accent-1)' }}>
          {getCategoryLabel(project.category, lang)}
          {project.subcategory ? `: ${getSubcategoryLabel(project.category, project.subcategory, lang)}` : ''}
        </span>
        <span className="mt-1 block text-xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
          {title}
        </span>
      </span>
    </button>
  )
}
