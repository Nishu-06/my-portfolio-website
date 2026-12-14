import { useCallback, useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Achievements from './components/Achievements'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Navbar from './components/Navbar'
import { FaArrowUp } from 'react-icons/fa'

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'dark'
  const saved = window.localStorage.getItem('theme')
  return saved === 'light' || saved === 'dark' ? saved : 'dark'
}

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Ambient background: drifting colour fields over a faint grid */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid mask-fade-bottom opacity-70" />
        <div
          className="absolute -left-[12%] -top-[10%] h-[36rem] w-[36rem] animate-aurora rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, var(--aurora-1), transparent 68%)' }}
        />
        <div
          className="absolute -right-[14%] top-[12%] h-[34rem] w-[34rem] animate-aurora-slow rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, var(--aurora-2), transparent 68%)' }}
        />
        <div
          className="absolute bottom-[-12%] left-[28%] h-[32rem] w-[32rem] animate-aurora rounded-full blur-[140px]"
          style={{ background: 'radial-gradient(circle, var(--aurora-3), transparent 70%)' }}
        />
      </div>

      {/* Reading progress */}
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left"
      >
        <div
          className="h-full w-full"
          style={{ background: 'linear-gradient(90deg, var(--accent), var(--gold))' }}
        />
      </motion.div>

      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:z-[70] focus:rounded-full focus:bg-surface-strong focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main className="px-4 pb-12 pt-4 md:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 md:gap-7">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Achievements />
          <Certifications />
          <Contact />
        </div>
      </main>

      <footer className="px-4 pb-10 md:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-line pt-8 text-sm text-faint md:flex-row">
          <p>© {new Date().getFullYear()} Nishu Kumari. All rights reserved.</p>
          <p className="font-mono text-xs tracking-wide">Built with React, Vite &amp; Tailwind CSS</p>
        </div>
      </footer>

      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={scrollToTop}
          className="glass-card card-hover fixed bottom-7 right-5 z-50 p-4 text-accent md:bottom-8 md:right-8"
          aria-label="Scroll to top"
        >
          <FaArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </div>
  )
}

export default App
