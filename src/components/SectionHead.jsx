export default function SectionHead({ title, text, action }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="h-section">{title}</h2>
        {text && <p className="lead mt-3">{text}</p>}
      </div>
      {action}
    </div>
  )
}
