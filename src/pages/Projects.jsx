import { useMemo, useState } from 'react'
import { useSeo } from '../hooks/useSeo'
import { useLang } from '../context/LanguageContext'
import { projectCategories, projects } from '../data/portfolioData'
import PageHeader from '../components/PageHeader'
import ProjectGrid from '../components/ProjectGrid'

function FilterBar({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = value === o.id
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.id)}
            className="rounded-full px-4 py-2 text-sm font-semibold transition-colors"
            style={
              active
                ? { background: 'var(--grad)', color: '#fff', border: '1px solid transparent' }
                : { background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border)' }
            }
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

export default function Projects() {
  useSeo('projects', '/projects')
  const { t, l } = useLang()
  const [cat, setCat] = useState('all')
  const [sub, setSub] = useState('all')

  const inCategory = useMemo(() => projects.filter((p) => cat === 'all' || p.category === cat), [cat])
  const visible = useMemo(() => inCategory.filter((p) => sub === 'all' || p.subcategory === sub), [inCategory, sub])

  // Only offer sub-filters that actually have projects, so no filter leads nowhere.
  const subOptions = useMemo(() => {
    const used = new Set(inCategory.map((p) => p.subcategory))
    return projectCategories
      .filter((c) => cat === 'all' || c.id === cat)
      .flatMap((c) => c.subcategories)
      .filter((s) => used.has(s.id))
  }, [inCategory, cat])

  const reset = () => { setCat('all'); setSub('all') }
  const hasProjects = projects.length > 0

  return (
    <>
      <PageHeader title={t.projects.title} lead={t.projects.lead} />
      <section className="section">
        <div className="wrap">
          {hasProjects && (
            <div className="mb-10 grid gap-4">
              <FilterBar
                label={t.projects.filterCategory}
                value={cat}
                onChange={(v) => { setCat(v); setSub('all') }}
                options={[{ id: 'all', label: t.projects.all }, ...projectCategories.map((c) => ({ id: c.id, label: l(c.label) }))]}
              />
              {subOptions.length > 1 && (
                <FilterBar
                  label={t.projects.filterSub}
                  value={sub}
                  onChange={setSub}
                  options={[{ id: 'all', label: t.projects.allSub }, ...subOptions.map((s) => ({ id: s.id, label: l(s.label) }))]}
                />
              )}
              <p role="status" className="text-sm" style={{ color: 'var(--muted)' }}>{t.projects.count(visible.length)}</p>
            </div>
          )}
          <ProjectGrid projects={visible} hasAnyProjects={hasProjects} onReset={reset} />
        </div>
      </section>
    </>
  )
}
