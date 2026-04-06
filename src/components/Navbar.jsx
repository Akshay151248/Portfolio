import { useState, useEffect } from 'react'
import { personal } from '../data/portfolio'
import ThemeToggle from './ThemeToggle'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map(l => document.querySelector(l.href))
    const observer = new IntersectionObserver(
      entries => { entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) }) },
      { rootMargin: '-40% 0px -50% 0px' }
    )
    sections.forEach(s => s && observer.observe(s))
    return () => sections.forEach(s => s && observer.unobserve(s))
  }, [])

  const handleNav = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={scrolled ? {
        backgroundColor: 'color-mix(in srgb, var(--color-bg) 95%, transparent)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid var(--color-border)',
      } : {}}
    >
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={e => handleNav(e, '#hero')}
          className="font-mono font-semibold text-lg tracking-tight hover:opacity-80 transition-opacity"
          style={{ color: 'var(--color-accent)' }}
        >
          ab<span style={{ color: 'var(--color-text-secondary)' }}>.</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={e => handleNav(e, link.href)}
                className="font-mono text-sm transition-colors duration-200"
                style={{ color: activeSection === link.href.slice(1) ? 'var(--color-accent)' : 'var(--color-text-secondary)' }}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${personal.email}`}
              className="font-mono text-sm px-4 py-1.5 rounded transition-all duration-200"
              style={{ border: '1px solid var(--color-accent)', color: 'var(--color-accent)' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--color-accent)'; e.currentTarget.style.color = 'var(--color-bg)' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--color-accent)' }}
            >
              Hire Me
            </a>
          </li>
          <li><ThemeToggle /></li>
        </ul>

        {/* Mobile: toggle + hamburger */}
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button onClick={() => setMenuOpen(o => !o)} className="flex flex-col gap-1.5 p-2" aria-label="Toggle menu">
            <span className={`block w-5 h-0.5 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} style={{ backgroundColor: 'var(--color-text-primary)' }} />
            <span className={`block w-5 h-0.5 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} style={{ backgroundColor: 'var(--color-text-primary)' }} />
            <span className={`block w-5 h-0.5 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} style={{ backgroundColor: 'var(--color-text-primary)' }} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'} border-b`}
        style={{ backgroundColor: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <a href={link.href} onClick={e => handleNav(e, link.href)}
                className="font-mono text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${personal.email}`} className="font-mono text-sm" style={{ color: 'var(--color-accent)' }}>
              {personal.email}
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
