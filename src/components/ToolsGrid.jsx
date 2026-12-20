import { tools } from '../data/portfolioData'

export default function ToolsGrid() {
  return (
    <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 sm:grid-cols-4">
      {tools.map((tool) => (
        <li key={tool.name} className="card flex items-center gap-3 p-4">
          <span
            aria-hidden="true"
            className="tile-mark shrink-0"
            style={{ background: `linear-gradient(135deg, hsl(${tool.hue} 75% 48%), hsl(${(tool.hue + 40) % 360} 70% 38%))` }}
          >
            {tool.mark}
          </span>
          <span className="font-semibold leading-tight">{tool.name}</span>
        </li>
      ))}
    </ul>
  )
}
