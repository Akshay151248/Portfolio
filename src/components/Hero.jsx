import { useEffect, useState } from 'react'
import { personal } from '../data/portfolio'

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
    <span className="font-mono" style={{ color: 'var(--color-accent)' }}>
      {displayed}
      <span className="animate-blink">|</span>
    </span>
  )
}

export default function Hero() {
  const [visible, setVisible] = useState(false)
  useEffect(() => { setTimeout(() => setVisible(true), 100) }, [])

  const fade = delay => ({
    style: { transitionDelay: `${delay}ms` },
    className: `transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`,
  })

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center px-6 pt-24 pb-12 max-w-5xl mx-auto">
      {/* Greeting */}
      <div {...fade(100)}>
        <p className="font-mono text-sm mb-4 tracking-widest uppercase" style={{ color: 'var(--color-text-secondary)' }}>
          👋 Hello, I'm
        </p>
      </div>

      {/* Name */}
      <div {...fade(200)}>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-sans font-semibold leading-tight mb-4" style={{ color: 'var(--color-text-primary)' }}>
          {personal.name}
        </h1>
      </div>

      {/* Typewriter */}
      <div {...fade(300)}>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-sans font-light mb-6 min-h-[2rem]" style={{ color: 'var(--color-text-secondary)' }}>
          <TypeWriter />
        </h2>
      </div>

      {/* Summary */}
      <div {...fade(400)}>
        <p className="text-base sm:text-lg max-w-2xl leading-relaxed mb-10 font-light" style={{ color: 'var(--color-text-secondary)' }}>
          {personal.tagline} 4+ years building OTT apps across{' '}
          <span style={{ color: 'var(--color-text-primary)' }}>React.js</span>,{' '}
          <span style={{ color: 'var(--color-text-primary)' }}>React Native</span>, and{' '}
          <span style={{ color: 'var(--color-text-primary)' }}>Lightning JS</span> — shipped to Smart TVs, Set-Top Boxes & web.
        </p>
      </div>

      {/* CTA Buttons */}
      <div {...fade(500)} style={{ ...fade(500).style, display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        <a
          href="#projects"
          onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}
          className="font-mono text-sm px-6 py-3 rounded font-medium transition-all duration-200"
          style={{ backgroundColor: 'var(--color-accent)', color: 'var(--color-bg)' }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-accent-hover)')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--color-accent)')}
        >
          View Projects →
        </a>
        <a
          href={`mailto:${personal.email}`}
          className="font-mono text-sm px-6 py-3 rounded transition-all duration-200"
          style={{ border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-accent)'; e.currentTarget.style.color = 'var(--color-accent)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-secondary)' }}
        >
          Get in Touch
        </a>
      </div>

    </section>
  )
}
