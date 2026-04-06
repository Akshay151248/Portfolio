import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

/**
 * Divider line between sections — uses CSS variable so it
 * responds correctly to both light and dark themes.
 */
function Divider() {
  return (
    <div className="max-w-5xl mx-auto px-6">
      <div style={{ borderTop: '1px solid var(--color-border)' }} />
    </div>
  )
}

export default function App() {
  return (
    /* bg and text colours are driven by CSS vars set in index.css */
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text-primary)' }}>
      <Navbar />
      <main>
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Skills />
        <Divider />
        <Projects />
        <Divider />
        <Experience />
        <Divider />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
