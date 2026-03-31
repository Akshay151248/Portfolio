import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { projects } from '../data/portfolio'

/**
 * Individual project card
 */
function ProjectCard({ project, index }) {
  const { ref, isVisible } = useScrollReveal()
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      ref={ref}
      className={`group border border-border rounded-lg p-6 flex flex-col gap-4 hover:border-border-light transition-all duration-500 bg-bg-card ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-4">
        <div>
          {/* Accent dot */}
          <div
            className="w-2 h-2 rounded-full mb-3"
            style={{ backgroundColor: project.color }}
          />
          <h3 className="text-text-primary font-semibold text-lg leading-tight">
            {project.title}
          </h3>
          <p className="font-mono text-xs text-text-muted mt-1">{project.subtitle}</p>
        </div>

        {/* External link icon (if available) */}
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-accent transition-colors shrink-0 mt-1"
            aria-label={`Visit ${project.title}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15,3 21,3 21,9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        )}
      </div>

      {/* Description */}
      <p className="text-text-secondary text-sm leading-relaxed">{project.description}</p>

      {/* Bullet points (expandable) */}
      <div className={`overflow-hidden transition-all duration-300 ${expanded ? 'max-h-96' : 'max-h-0'}`}>
        <ul className="flex flex-col gap-2 pt-1">
          {project.points.map((pt, i) => (
            <li key={i} className="flex gap-2 items-start text-sm text-text-muted">
              <span className="shrink-0 mt-1" style={{ color: project.color }}>▸</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Toggle details */}
      <button
        onClick={() => setExpanded(e => !e)}
        className="font-mono text-xs text-text-muted hover:text-accent transition-colors self-start"
      >
        {expanded ? '− less' : '+ details'}
      </button>

      {/* Tech stack tags */}
      <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-border">
        {project.tech.map(t => (
          <span
            key={t}
            className="font-mono text-xs text-text-muted px-2 py-0.5 bg-bg-secondary rounded"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="projects" className="py-24 px-6 max-w-5xl mx-auto">
      <div ref={ref}>
        <p
          className={`font-mono text-accent text-sm tracking-widest uppercase mb-3 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          03. Projects
        </p>
        <h2
          className={`text-3xl sm:text-4xl font-sans font-semibold text-text-primary mb-4 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '100ms' }}
        >
          What I've Built
        </h2>
        <p
          className={`text-text-muted text-sm max-w-xl mb-12 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '200ms' }}
        >
          OTT platforms and streaming applications deployed at scale — click "+ details" on each card for full breakdown.
        </p>
      </div>

      {/* Cards grid: 2 col on md, 3 col on lg */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
