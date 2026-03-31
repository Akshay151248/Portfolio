import useScrollReveal from '../hooks/useScrollReveal'
import { personal, education, achievements } from '../data/portfolio'

export default function About() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <div ref={ref}>
        {/* Section label */}
        <p
          className={`font-mono text-accent text-sm tracking-widest uppercase mb-3 transition-all duration-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          01. About
        </p>

        <h2
          className={`text-3xl sm:text-4xl font-sans font-semibold text-text-primary mb-12 transition-all duration-600 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '100ms' }}
        >
          Who I am
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div
            className={`transition-all duration-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <p className="text-text-secondary leading-relaxed text-base mb-6">
              {personal.summary}
            </p>
            <p className="text-text-secondary leading-relaxed text-base mb-8">
              I specialise in building OTT streaming interfaces that run flawlessly on everything from 
              low-end Set-Top Boxes to flagship Smart TVs — and everything in between on web and mobile.
              I care deeply about performance, code quality, and the end-user experience.
            </p>
            <div className="flex flex-col gap-2 font-mono text-sm">
              <span className="text-text-muted">
                <span className="text-text-secondary">📍 </span>
                {personal.location}
              </span>
              <span className="text-text-muted">
                <span className="text-text-secondary">✉️ </span>
                <a href={`mailto:${personal.email}`} className="text-accent hover:underline">{personal.email}</a>
              </span>
              <span className="text-text-muted">
                <span className="text-text-secondary">📞 </span>
                {personal.phone}
              </span>
            </div>
          </div>

          {/* Education + Achievements */}
          <div
            className={`transition-all duration-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: '300ms' }}
          >
            {/* Education card */}
            <div className="border border-border rounded-lg p-5 mb-6 hover:border-border-light transition-colors">
              <p className="font-mono text-xs text-text-muted uppercase tracking-widest mb-2">Education</p>
              <h3 className="text-text-primary font-medium mb-1">{education.degree}</h3>
              <p className="text-text-secondary text-sm">{education.institution}</p>
              <p className="text-text-muted font-mono text-xs mt-1">{education.location}</p>
            </div>

            {/* Achievements */}
            <div className="border border-border rounded-lg p-5 hover:border-border-light transition-colors">
              <p className="font-mono text-xs text-text-muted uppercase tracking-widest mb-4">Achievements</p>
              <ul className="flex flex-col gap-3">
                {achievements.map((a, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="text-accent mt-0.5 shrink-0">▸</span>
                    <div>
                      <span className="text-text-primary text-sm font-medium">{a.title}</span>
                      {a.year && <span className="font-mono text-xs text-text-muted ml-2">{a.year}</span>}
                      <p className="text-text-muted text-xs mt-0.5">{a.desc}</p>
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
