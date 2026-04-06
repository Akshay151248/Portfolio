import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { projects } from '../data/portfolio'

function ProjectCard({ project, index }) {
  const { ref, isVisible } = useScrollReveal()
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      ref={ref}
      className={`group rounded-lg p-6 flex flex-col gap-4 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 100}ms`, border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-card)' }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--color-border-light)')}
      onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--color-border)')}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="w-2 h-2 rounded-full mb-3" style={{ backgroundColor: 'var(--color-accent)' }} />
          <h3 className="font-semibold text-lg leading-tight" style={{ color: 'var(--color-text-primary)' }}>
            {project.title || project.name}
          </h3>
          <p className="font-mono text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
            {project.subtitle}
          </p>
        </div>
        {project.link && project.link !== '#' && (
          <a href={project.link} target="_blank" rel="noopener noreferrer"
            className="transition-colors shrink-0 mt-1"
            style={{ color: 'var(--color-text-muted)' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15,3 21,3 21,9" /><line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        )}
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
        {project.description}
      </p>

      {/* Expandable highlights */}
      <div className={`overflow-hidden transition-all duration-300 ${expanded ? 'max-h-96' : 'max-h-0'}`}>
        <ul className="flex flex-col gap-2 pt-1">
          {(project.points || project.highlights || []).map((pt, i) => (
            <li key={i} className="flex gap-2 items-start text-sm" style={{ color: 'var(--color-text-muted)' }}>
              <span className="shrink-0 mt-1" style={{ color: 'var(--color-accent)' }}>▸</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={() => setExpanded(e => !e)}
        className="font-mono text-xs self-start transition-colors"
        style={{ color: 'var(--color-text-muted)' }}
        onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-accent)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}
      >
        {expanded ? '− less' : '+ details'}
      </button>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2 mt-auto pt-2" style={{ borderTop: '1px solid var(--color-border)' }}>
        {project.tech.map(t => (
          <span key={t} className="font-mono text-xs px-2 py-0.5 rounded"
            style={{ backgroundColor: 'var(--color-bg-secondary)', color: 'var(--color-text-muted)' }}>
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
        <p className={`font-mono text-sm tracking-widest uppercase mb-3 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ color: 'var(--color-accent)' }}>
          Projects
        </p>
        <h2 className={`text-3xl sm:text-4xl font-sans font-semibold mb-4 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '100ms', color: 'var(--color-text-primary)' }}>
          What I've Built
        </h2>
        <p className={`text-sm max-w-xl mb-12 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '200ms', color: 'var(--color-text-muted)' }}>
          OTT platforms and streaming applications deployed at scale — click "+ details" for full breakdown.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project, i) => <ProjectCard key={project.id} project={project} index={i} />)}
      </div>
    </section>
  )
}
