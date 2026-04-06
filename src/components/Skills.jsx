import useScrollReveal from '../hooks/useScrollReveal'
import { skillGroups } from '../data/portfolio'

function SkillTag({ label }) {
  return (
    <span
      className="font-mono text-xs px-3 py-1.5 rounded cursor-default transition-all duration-200"
      style={{ border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-accent)'; e.currentTarget.style.color = 'var(--color-accent)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-secondary)' }}
    >
      {label}
    </span>
  )
}

function SkillGroup({ group, delay }) {
  const { ref, isVisible } = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`rounded-lg p-5 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ transitionDelay: `${delay}ms`, border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-card)' }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--color-border-light)')}
      onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--color-border)')}
    >
      <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>
        {group.category}
      </p>
      <div className="flex flex-wrap gap-2">
        {group.skills.map(skill => <SkillTag key={skill} label={skill} />)}
      </div>
    </div>
  )
}

export default function Skills() {
  const { ref, isVisible } = useScrollReveal()
  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto">
      <div ref={ref}>
        <p className={`font-mono text-sm tracking-widest uppercase mb-3 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ color: 'var(--color-accent)' }}>
          Skills
        </p>
        <h2 className={`text-3xl sm:text-4xl font-sans font-semibold mb-12 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '100ms', color: 'var(--color-text-primary)' }}>
          Tech Stack
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group, i) => <SkillGroup key={group.category} group={group} delay={i * 80} />)}
      </div>
    </section>
  )
}
