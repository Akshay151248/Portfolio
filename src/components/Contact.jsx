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

  return (
    <section id="contact" className="py-24 px-6 max-w-5xl mx-auto">
      <div ref={ref}>
        <p
          className={`font-mono text-accent text-sm tracking-widest uppercase mb-3 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          05. Contact
        </p>
        <h2
          className={`text-3xl sm:text-4xl font-sans font-semibold text-text-primary mb-6 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '100ms' }}
        >
          Let's Work Together
        </h2>
        <p
          className={`text-text-secondary max-w-xl leading-relaxed mb-14 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '200ms' }}
        >
          I'm open to senior frontend roles, especially in OTT, streaming, or media tech. 
          Got an interesting project or want to say hi? My inbox is always open.
        </p>

        {/* Contact cards */}
        <div
          className={`grid sm:grid-cols-3 gap-4 mb-14 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '300ms' }}
        >
          {SOCIAL_LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="group border border-border rounded-lg p-5 flex flex-col gap-3 hover:border-accent transition-all duration-200 bg-bg-card"
            >
              <span className="text-text-muted group-hover:text-accent transition-colors">{link.icon}</span>
              <div>
                <p className="font-mono text-xs text-text-muted uppercase tracking-widest mb-1">{link.label}</p>
                <p className="text-text-primary text-sm group-hover:text-accent transition-colors break-all">{link.value}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Big CTA */}
        <div
          className={`text-center border border-border rounded-xl p-10 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '400ms' }}
        >
          <p className="text-text-secondary mb-6 text-lg">Ready to build something great?</p>
          <a
            href={`mailto:${personal.email}`}
            className="inline-block font-mono text-sm bg-accent text-bg px-8 py-3.5 rounded hover:bg-accent-hover transition-colors duration-200 font-medium"
          >
            Say Hello →
          </a>
        </div>
      </div>
    </section>
  )
}
