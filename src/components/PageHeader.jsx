export default function PageHeader({ title, lead }) {
  return (
    <header className="relative overflow-hidden" style={{ borderBottom: '1px solid var(--border)' }}>
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap relative z-10 py-14 sm:py-20">
        <h1 className="h-page">{title}</h1>
        {lead && <p className="lead mt-4">{lead}</p>}
      </div>
    </header>
  )
}
