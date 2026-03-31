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
 * Root application component.
 * Composes all sections in order with shared layout.
 */
export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text-primary">
      {/* Fixed navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <Hero />

        {/* Divider line */}
        <div className="max-w-5xl mx-auto px-6">
          <div className="border-t border-border" />
        </div>

        <About />

        <div className="max-w-5xl mx-auto px-6">
          <div className="border-t border-border" />
        </div>

        <Skills />

        <div className="max-w-5xl mx-auto px-6">
          <div className="border-t border-border" />
        </div>

        <Projects />

        <div className="max-w-5xl mx-auto px-6">
          <div className="border-t border-border" />
        </div>

        <Experience />

        <div className="max-w-5xl mx-auto px-6">
          <div className="border-t border-border" />
        </div>

        <Contact />
      </main>

      <Footer />

      {/* Floating scroll-to-top */}
      <ScrollToTop />
    </div>
  )
}
