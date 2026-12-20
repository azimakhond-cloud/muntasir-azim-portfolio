import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

export default function FaqAccordion({ items, defaultOpen = null }) {
  const { l } = useLang()
  const uid = useId()
  const [open, setOpen] = useState(defaultOpen)
  return (
    <ul className="m-0 grid list-none gap-3 p-0">
      {items.map((item) => {
        const isOpen = open === item.id
        const btnId = `${uid}-b-${item.id}`
        const panelId = `${uid}-p-${item.id}`
        return (
          <li key={item.id} className="card" style={{ boxShadow: isOpen ? 'var(--shadow)' : 'none', borderColor: isOpen ? 'var(--accent-1)' : 'var(--border)' }}>
            <h3 style={{ fontSize: '1.05rem' }}>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-[20px] p-5 text-left font-semibold"
                style={{ background: 'transparent', border: 0, color: 'var(--text)', font: 'inherit', fontWeight: 600 }}
              >
                <span>{l(item.q)}</span>
                <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} style={{ display: 'inline-flex', color: 'var(--accent-1)' }}>
                  <ChevronDown size={22} aria-hidden="true" />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ overflow: 'hidden' }}
                >
                  <p className="px-5 pb-5" style={{ color: 'var(--muted)' }}>{l(item.a)}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
