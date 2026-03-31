import { useEffect, useState } from 'react'
import { personal } from '../data/portfolio'

// Typewriter cycling through roles
const ROLES = [
  'Senior Frontend Engineer',
  'OTT Platform Developer',
  'React.js Specialist',
  'Smart TV App Builder',
]

function TypeWriter() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = ROLES[roleIdx]
    let timeout

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIdx(i => (i + 1) % ROLES.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIdx])

  return (
    <span className="text-accent font-mono">
      {displayed}
      <span className="animate-blink">|</span>
    </span>
  )
}

export default function Hero() {
  const [visible, setVisible] = useState(false)
  useEffect(() => { setTimeout(() => setVisible(true), 100) }, [])

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center px-6 pt-24 pb-12 max-w-5xl mx-auto"
    >
      {/* Greeting */}
      <div
        className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        style={{ transitionDelay: '100ms' }}
      >
        <p className="font-mono text-text-secondary text-sm mb-4 tracking-widest uppercase">
          👋 Hello, I'm
        </p>
      </div>

      {/* Name */}
      <div
        className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        style={{ transitionDelay: '200ms' }}
      >
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-sans font-semibold text-text-primary leading-tight mb-4">
          {personal.name}
        </h1>
      </div>

      {/* Typewriter role */}
      <div
        className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        style={{ transitionDelay: '300ms' }}
      >
        <h2 className="text-xl sm:text-2xl md:text-3xl font-sans font-light text-text-secondary mb-6 min-h-[2rem]">
          <TypeWriter />
        </h2>
      </div>

      {/* Summary */}
      <div
        className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        style={{ transitionDelay: '400ms' }}
      >
        <p className="text-text-secondary text-base sm:text-lg max-w-2xl leading-relaxed mb-10 font-light">
          {personal.tagline} 4+ years building OTT apps across{' '}
          <span className="text-text-primary">React.js</span>,{' '}
          <span className="text-text-primary">React Native</span>, and{' '}
          <span className="text-text-primary">Lightning JS</span> — shipped to Smart TVs,
          Set-Top Boxes & web.
        </p>
      </div>

      {/* CTA Buttons */}
      <div
        className={`transition-all duration-700 flex flex-wrap gap-4 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        style={{ transitionDelay: '500ms' }}
      >
        <a
          href="#projects"
          onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}
          className="font-mono text-sm bg-accent text-bg px-6 py-3 rounded hover:bg-accent-hover transition-colors duration-200 font-medium"
        >
          View Projects →
        </a>
        <a
          href={`mailto:${personal.email}`}
          className="font-mono text-sm border border-border text-text-secondary px-6 py-3 rounded hover:border-accent hover:text-accent transition-all duration-200"
        >
          Get in Touch
        </a>
      </div>

      {/* Scroll indicator */}
      <div
        className={`mt-20 transition-all duration-700 ${visible ? 'opacity-100' : 'opacity-0'}`}
        style={{ transitionDelay: '800ms' }}
      >
        <div className="flex items-center gap-3">
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-border to-transparent" />
          <span className="font-mono text-xs text-text-muted tracking-widest uppercase rotate-0">scroll</span>
        </div>
      </div>
    </section>
  )
}
