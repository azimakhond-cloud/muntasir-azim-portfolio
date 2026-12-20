import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { ExternalLink, X } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { useBodyLock } from '../hooks/useBodyLock'
import { getCategoryLabel, getSubcategoryLabel } from '../utils/projects'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

function Detail({ label, children }) {
  return (
    <div>
      <h3 className="text-sm font-semibold" style={{ color: 'var(--accent-1)', fontFamily: 'var(--font-body)', letterSpacing: 0 }}>
        {label}
      </h3>
      <div className="mt-1" style={{ color: 'var(--text)' }}>{children}</div>
    </div>
  )
}

export default function ProjectModal({ project, onClose }) {
  const { t, l, lang } = useLang()
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  useBodyLock(true)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
        return
      }
      if (e.key === 'Tab' && panelRef.current) {
        const items = [...panelRef.current.querySelectorAll(FOCUSABLE)]
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const title = l(project.title)
  const sub = project.subcategory ? getSubcategoryLabel(project.category, project.subcategory, lang) : ''

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6"
      style={{ background: 'rgba(5, 8, 22, 0.72)', backdropFilter: 'blur(4px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="card relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden !rounded-b-none sm:!rounded-b-[20px]"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="icon-btn absolute right-3 top-3 z-10"
          aria-label={t.modal.close}
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="overflow-y-auto">
          {project.image && (
            <img
              src={project.image}
              alt={l(project.imageAlt) || title}
              className={`max-h-[60dvh] w-full ${project.imageFit === 'contain' ? 'object-contain' : 'object-cover'}`}
              style={{ background: 'var(--surface-2)' }}
            />
          )}
          <div className="grid gap-5 p-6 sm:p-8">
            <div>
              <p className="text-sm font-medium" style={{ color: 'var(--accent-1)' }}>
                {getCategoryLabel(project.category, lang)}
                {sub ? `: ${sub}` : ''}
              </p>
              <h2 id="project-modal-title" className="mt-1 text-2xl font-bold sm:text-3xl">
                {title}
              </h2>
            </div>
            {project.description && <p style={{ color: 'var(--muted)' }}>{l(project.description)}</p>}
            {project.objective && <Detail label={t.modal.objective}>{l(project.objective)}</Detail>}
            {project.role && <Detail label={t.modal.role}>{l(project.role)}</Detail>}
            {project.results && <Detail label={t.modal.results}>{l(project.results)}</Detail>}
            {project.tools?.length > 0 && (
              <Detail label={t.modal.tools}>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {project.tools.map((tool) => (
                    <li key={tool} className="chip">{tool}</li>
                  ))}
                </ul>
              </Detail>
            )}
            {project.link && (
              <div>
                <a className="btn btn-primary" href={project.link} target="_blank" rel="noopener noreferrer">
                  {t.modal.viewFull}
                  <ExternalLink size={18} aria-hidden="true" />
                  <span className="sr-only"> {t.common.opensNewTab}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
