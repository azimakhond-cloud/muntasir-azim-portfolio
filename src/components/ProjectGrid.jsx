import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ExternalLink, FolderOpen } from 'lucide-react'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import { useLang } from '../context/LanguageContext'
import { driveFolderUrl } from '../data/portfolioData'

export function ProjectsEmptyState() {
  const { t } = useLang()
  return (
    <div className="card mx-auto grid max-w-xl justify-items-center gap-4 p-8 text-center sm:p-10">
      <span className="grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: 'var(--grad)' }}>
        <FolderOpen size={26} aria-hidden="true" />
      </span>
      <h3 className="text-xl font-semibold">{t.projects.emptyTitle}</h3>
      <p style={{ color: 'var(--muted)' }}>{t.projects.emptyText}</p>
      <a className="btn btn-ghost" href={driveFolderUrl} target="_blank" rel="noopener noreferrer">
        {t.projects.openDrive}
        <ExternalLink size={17} aria-hidden="true" />
        <span className="sr-only"> {t.common.opensNewTab}</span>
      </a>
    </div>
  )
}

/** Grid of project cards plus the details modal. Shows the empty state if there are no projects at all. */
export default function ProjectGrid({ projects, hasAnyProjects = projects.length > 0, onReset }) {
  const { t } = useLang()
  const [selected, setSelected] = useState(null)
  const openerRef = useRef(null)

  const open = useCallback((project, opener) => {
    openerRef.current = opener
    setSelected(project)
  }, [])
  const close = useCallback(() => {
    setSelected(null)
    // Return focus to the card that opened the dialog.
    requestAnimationFrame(() => openerRef.current?.focus?.())
  }, [])

  if (!hasAnyProjects) return <ProjectsEmptyState />

  if (projects.length === 0) {
    return (
      <div className="card mx-auto grid max-w-xl justify-items-center gap-3 p-8 text-center">
        <h3 className="text-xl font-semibold">{t.projects.noMatchTitle}</h3>
        <p style={{ color: 'var(--muted)' }}>{t.projects.noMatchText}</p>
        {onReset && (
          <button type="button" className="btn btn-ghost" onClick={onReset}>
            {t.projects.showAll}
          </button>
        )}
      </div>
    )
  }

  return (
    <>
      <motion.ul layout className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {projects.map((p) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={p} onOpen={open} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      <AnimatePresence>{selected && <ProjectModal key={selected.id} project={selected} onClose={close} />}</AnimatePresence>
    </>
  )
}
