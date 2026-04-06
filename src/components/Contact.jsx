import useScrollReveal from '../hooks/useScrollReveal'
import { personal } from '../data/portfolio'

const SOCIAL_LINKS = [
  {
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'akshay-boya',
    href: personal.linkedin,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: 'Akshay151248',
    href: personal.github,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1.02.07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: personal.phone,
    href: `tel:${personal.phone}`,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.08 6.08l1.98-1.98a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
]

export default function Contact() {
  const { ref, isVisible } = useScrollReveal()
  const vis = isVisible

  return (
    <section id="contact" className="py-24 px-6 max-w-5xl mx-auto">
      <div ref={ref}>
        <p className={`font-mono text-sm tracking-widest uppercase mb-3 transition-all duration-500 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ color: 'var(--color-accent)' }}>
          Contact
        </p>
        <h2 className={`text-3xl sm:text-4xl font-sans font-semibold mb-6 transition-all duration-500 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '100ms', color: 'var(--color-text-primary)' }}>
          Let's Work Together
        </h2>
        <p className={`max-w-xl leading-relaxed mb-14 transition-all duration-500 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '200ms', color: 'var(--color-text-secondary)' }}>
          I'm open to senior frontend roles, especially in OTT, streaming, or media tech.
          Got an interesting project or want to say hi? My inbox is always open.
        </p>

        {/* Contact cards */}
        <div className={`grid sm:grid-cols-4 gap-4 mb-14 transition-all duration-500 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '300ms' }}>
          {SOCIAL_LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="group rounded-lg p-5 flex flex-col gap-3 transition-all duration-200"
              style={{ border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-card)' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--color-accent)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--color-border)')}
            >
              <span className="transition-colors group-hover:opacity-100" style={{ color: 'var(--color-text-muted)' }}>
                {link.icon}
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--color-text-muted)' }}>
                  {link.label}
                </p>
                <p className="text-sm break-all transition-colors" style={{ color: 'var(--color-text-primary)' }}>
                  {link.value}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Big CTA */}
        <div className={`text-center rounded-xl p-10 transition-all duration-500 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '400ms', border: '1px solid var(--color-border)' }}>
          <p className="text-lg mb-6" style={{ color: 'var(--color-text-secondary)' }}>
            Ready to build something great?
          </p>
          <a
            href={`mailto:${personal.email}`}
            className="inline-block font-mono text-sm px-8 py-3.5 rounded font-medium transition-all duration-200"
            style={{ backgroundColor: 'var(--color-accent)', color: 'var(--color-bg)' }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-accent-hover)')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--color-accent)')}
          >
            Say Hello →
          </a>
        </div>
      </div>
    </section>
  )
}
