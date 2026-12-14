import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaBars, FaMoon, FaSun, FaTimes } from 'react-icons/fa'

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
]

const Navbar = ({ theme, onToggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const themeToggle = (
    <button
      onClick={onToggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
      style={{ background: 'var(--surface-muted)' }}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    >
      {theme === 'dark' ? <FaSun className="h-4 w-4" /> : <FaMoon className="h-4 w-4" />}
    </button>
  )

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-50 px-4 pt-4 md:px-6"
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 md:px-5 ${
          isScrolled ? 'border-line-strong shadow-lift' : 'border-line'
        }`}
        style={{ background: isScrolled ? 'var(--surface-strong)' : 'var(--surface)', backdropFilter: 'blur(20px)' }}
      >
        <a href="#home" className="flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full font-display text-sm font-semibold tracking-[0.12em] text-accent-ink"
            style={{ background: 'linear-gradient(135deg, var(--accent), var(--gold))' }}
          >
            NK
          </span>
          <div className="hidden sm:block">
            <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.22em] text-faint">
              Portfolio
            </p>
            <p className="font-display text-sm font-semibold text-ink">Nishu Kumari</p>
          </div>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1)
            return (
              <a
                key={item.name}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-ink ${
                  isActive ? 'text-ink' : 'text-muted'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-line"
                    style={{ background: 'var(--accent-soft)' }}
                  />
                )}
                {item.name}
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          {themeToggle}
          <a href="#contact" className="btn-primary hidden !px-5 !py-2.5 lg:inline-flex">
            Let&apos;s Connect
          </a>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink lg:hidden"
            style={{ background: 'var(--surface-muted)' }}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <FaTimes className="h-4 w-4" /> : <FaBars className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card mx-auto mt-3 max-w-7xl p-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeSection === item.href.slice(1)
                    ? 'bg-surface-muted text-accent'
                    : 'text-body hover:bg-surface-muted hover:text-ink'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}

export default Navbar
