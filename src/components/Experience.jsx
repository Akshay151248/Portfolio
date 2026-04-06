import useScrollReveal from '../hooks/useScrollReveal'
import { experience } from '../data/portfolio'

function ExperienceItem({ job, index, isLast }) {
  const { ref, isVisible } = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`relative flex gap-6 transition-all duration-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Timeline spine */}
      <div className="flex flex-col items-center shrink-0">
        <div className="w-3 h-3 rounded-full border-2 mt-1.5 shrink-0 z-10"
          style={{ borderColor: 'var(--color-accent)', backgroundColor: 'var(--color-bg)' }} />
        {!isLast && <div className="w-px flex-1 mt-1" style={{ backgroundColor: 'var(--color-border)' }} />}
      </div>

      {/* Content */}
      <div className="pb-12">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <h3 className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>{job.role}</h3>
          <span style={{ color: 'var(--color-text-muted)' }}>@</span>
          <span className="font-mono text-sm" style={{ color: 'var(--color-accent)' }}>{job.company}</span>
        </div>
        <div className="flex gap-4 mb-5">
          <span className="font-mono text-xs" style={{ color: 'var(--color-text-muted)' }}>{job.period}</span>
          <span className="font-mono text-xs" style={{ color: 'var(--color-text-muted)' }}>· {job.location}</span>
        </div>
        <ul className="flex flex-col gap-2.5">
          {job.points.map((pt, i) => (
            <li key={i} className="flex gap-3 items-start text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              <span className="shrink-0 mt-0.5" style={{ color: 'var(--color-accent)' }}>▸</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Experience() {
  const { ref, isVisible } = useScrollReveal()
  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto">
      <div ref={ref}>
        <p className={`font-mono text-sm tracking-widest uppercase mb-3 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ color: 'var(--color-accent)' }}>
          Experience
        </p>
        <h2 className={`text-3xl sm:text-4xl font-sans font-semibold mb-14 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '100ms', color: 'var(--color-text-primary)' }}>
          Work History
        </h2>
      </div>
      <div className="ml-0 sm:ml-4">
        {experience.map((job, i) => (
          <ExperienceItem key={job.id} job={job} index={i} isLast={i === experience.length - 1} />
        ))}
      </div>
    </section>
  )
}
