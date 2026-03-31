import useScrollReveal from '../hooks/useScrollReveal'
import { skillGroups } from '../data/portfolio'

/**
 * Single skill pill
 */
function SkillTag({ label }) {
  return (
    <span className="font-mono text-xs border border-border text-text-secondary px-3 py-1.5 rounded hover:border-accent hover:text-accent transition-all duration-200 cursor-default">
      {label}
    </span>
  )
}

/**
 * Skill group card
 */
function SkillGroup({ group, delay }) {
  const { ref, isVisible } = useScrollReveal()

  return (
    <div
      ref={ref}
      className={`border border-border rounded-lg p-5 hover:border-border-light transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <p className="font-mono text-xs text-accent uppercase tracking-widest mb-4">
        {group.category}
      </p>
      <div className="flex flex-wrap gap-2">
        {group.skills.map(skill => (
          <SkillTag key={skill} label={skill} />
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto">
      <div ref={ref}>
        <p
          className={`font-mono text-accent text-sm tracking-widest uppercase mb-3 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          02. Skills
        </p>
        <h2
          className={`text-3xl sm:text-4xl font-sans font-semibold text-text-primary mb-12 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '100ms' }}
        >
          Tech Stack
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group, i) => (
          <SkillGroup key={group.category} group={group} delay={i * 80} />
        ))}
      </div>
    </section>
  )
}
