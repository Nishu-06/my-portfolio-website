import { motion } from 'framer-motion'
import { FaArrowRight, FaCode, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'

const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/Nishu-06', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/nishu-kumari-5b4b61266', label: 'LinkedIn' },
  { icon: FaCode, href: 'https://leetcode.com/Nishu_kumari6', label: 'LeetCode' },
  { icon: FaEnvelope, href: 'mailto:kumarinishu407@gmail.com', label: 'Email' },
]

const highlights = [
  { label: 'Current Role', value: 'Software Developer at Standard Chartered GBS, Bangalore' },
  { label: 'Core Work', value: 'Java and Spring Boot services, enterprise integrations, containers, CI/CD' },
  { label: 'Problem Solving', value: '400+ LeetCode problems, 1525 contest rating' },
]

const marqueeTech = [
  'Java', 'Spring Boot', 'Apache Camel', 'IBM MQ', 'Node.js', 'Express.js', 'React.js',
  'Next.js', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Podman', 'Azure DevOps',
  'Ansible', 'AWS', 'LLMs', 'RAG',
]

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden rounded-[1.75rem] border border-line px-5 py-14 shadow-card backdrop-blur-xl md:rounded-[2.5rem] md:px-12 md:py-20"
      style={{ background: 'var(--surface)' }}
    >
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
      <div
        aria-hidden
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full blur-[90px]"
        style={{ background: 'radial-gradient(circle, var(--aurora-1), transparent 70%)' }}
      />

      <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-1.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.2em] text-accent"
            style={{ background: 'var(--accent-soft)' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-accent" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Open to new opportunities
          </span>

          <h1 className="mt-7 max-w-4xl text-balance font-display text-[2.6rem] font-semibold leading-[1.05] text-ink sm:text-6xl lg:text-[4.2rem]">
            Building reliable backend systems and{' '}
            <span className="gradient-text">AI-powered products</span>.
          </h1>

          <p className="mt-7 max-w-2xl text-pretty text-base leading-8 text-muted md:text-lg">
            I&apos;m Nishu Kumari, a software developer at Standard Chartered GBS in Bangalore. I work on
            enterprise batch-processing applications, Java services, system integrations, and delivery
            automation, with additional experience building full-stack and AI-powered products.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary group">
              Explore Projects
              <FaArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href="mailto:kumarinishu407@gmail.com?subject=Portfolio%20Inquiry" className="btn-ghost">
              Contact Me
            </a>
          </div>

          <div className="mt-11 grid gap-3 sm:grid-cols-3">
            {highlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 + index * 0.08 }}
                className="glass-card card-hover p-5"
              >
                <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.2em] text-accent">
                  {item.label}
                </p>
                <p className="mt-3 text-sm font-medium leading-6 text-ink">{item.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-2.5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="chip gap-2 !px-4 !py-2"
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
          className="justify-self-center lg:justify-self-end"
        >
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-[2.25rem] opacity-50 blur-2xl"
              style={{ background: 'linear-gradient(135deg, var(--accent), var(--gold))' }}
            />
            <div className="glass-card relative max-w-sm p-5">
              <div className="overflow-hidden rounded-[1.5rem] border border-line">
                <img
                  src="/profile.jpg"
                  alt="Nishu Kumari"
                  width="384"
                  height="384"
                  className="h-[22rem] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="mt-5 border-t border-line pt-5">
                <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.2em] text-accent">
                  Based in Bangalore, India
                </p>
                <h2 className="mt-2.5 font-display text-2xl font-semibold text-ink">Nishu Kumari</h2>
                <p className="mt-2.5 text-sm leading-6 text-muted">
                  B.Tech in Computer Science and Engineering, VIT Andhra Pradesh (2026). I focus on backend
                  development, platform delivery, and practical AI workflows.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tech ticker */}
      <div className="relative z-10 mt-14 border-t border-line pt-7">
        <div className="mask-fade-edges overflow-hidden">
          <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
            {[...marqueeTech, ...marqueeTech].map((tech, index) => (
              <span
                key={`${tech}-${index}`}
                className="whitespace-nowrap rounded-full border border-line px-4 py-2 font-mono text-xs text-muted"
                style={{ background: 'var(--surface-muted)' }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
