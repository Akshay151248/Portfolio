import useScrollReveal from '../hooks/useScrollReveal'
import { personal, education, achievements } from '../data/portfolio'

export default function About() {
  const { ref, isVisible } = useScrollReveal()
  const vis = isVisible

  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <div ref={ref}>
        <p className={`font-mono text-sm tracking-widest uppercase mb-3 transition-all duration-500 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ color: 'var(--color-accent)' }}>
          About
        </p>
        <h2 className={`text-3xl sm:text-4xl font-sans font-semibold mb-12 transition-all duration-500 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '100ms', color: 'var(--color-text-primary)' }}>
          Who I am
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div className={`transition-all duration-600 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '200ms' }}>
            <p className="leading-relaxed text-base mb-6" style={{ color: 'var(--color-text-secondary)' }}>
              {personal.summary}
            </p>
            <p className="leading-relaxed text-base mb-8" style={{ color: 'var(--color-text-secondary)' }}>
              I specialise in building OTT streaming interfaces that run flawlessly on everything from
              low-end Set-Top Boxes to flagship Smart TVs — and everything in between on web and mobile.
            </p>
            <div className="flex flex-col gap-2 font-mono text-sm">
              <span style={{ color: 'var(--color-text-muted)' }}>
                <span style={{ color: 'var(--color-text-secondary)' }}>📍 </span>{personal.location}
              </span>
              <span style={{ color: 'var(--color-text-muted)' }}>
                <span style={{ color: 'var(--color-text-secondary)' }}>✉️ </span>
                <a href={`mailto:${personal.email}`} className="hover:underline" style={{ color: 'var(--color-accent)' }}>{personal.email}</a>
              </span>
              <span style={{ color: 'var(--color-text-muted)' }}>
                <span style={{ color: 'var(--color-text-secondary)' }}>📞 </span>{personal.phone}
              </span>
            </div>
          </div>

          {/* Education + Achievements */}
          <div className={`transition-all duration-600 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '300ms' }}>
            {/* Education */}
            <div className="rounded-lg p-5 mb-6 transition-colors duration-200"
              style={{ border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-card)' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--color-border-light)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--color-border)')}>
              <p className="font-mono text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--color-text-muted)' }}>Education</p>
              <h3 className="font-medium mb-1" style={{ color: 'var(--color-text-primary)' }}>{education.degree}</h3>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{education.institution}</p>
              <p className="font-mono text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>{education.location}</p>
            </div>

            {/* Achievements */}
            <div className="rounded-lg p-5 transition-colors duration-200"
              style={{ border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-card)' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--color-border-light)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--color-border)')}>
              <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--color-text-muted)' }}>Achievements</p>
              <ul className="flex flex-col gap-3">
                {achievements.map((a, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }}>▸</span>
                    <div>
                      <span className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{a.title}</span>
                      {a.year && <span className="font-mono text-xs ml-2" style={{ color: 'var(--color-text-muted)' }}>{a.year}</span>}
                      <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{a.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
