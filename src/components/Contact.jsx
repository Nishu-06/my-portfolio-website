import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaCheck, FaCode, FaCopy, FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'

const Contact = () => {
  const [emailCopied, setEmailCopied] = useState(false)

  const contactMethods = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: 'kumarinishu407@gmail.com',
      href: 'mailto:kumarinishu407@gmail.com',
    },
    {
      icon: FaPhone,
      label: 'Phone',
      value: '+91 9060745230',
      href: 'tel:+919060745230',
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: 'Bangalore, India',
      href: null,
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: 'github.com/Nishu-06',
      href: 'https://github.com/Nishu-06',
    },
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/nishu-kumari-5b4b61266',
      href: 'https://www.linkedin.com/in/nishu-kumari-5b4b61266',
    },
    {
      icon: FaCode,
      label: 'LeetCode',
      value: 'leetcode.com/Nishu_kumari6',
      href: 'https://leetcode.com/Nishu_kumari6',
    },
  ]

  const copyEmailToClipboard = async () => {
    try {
      await navigator.clipboard.writeText('kumarinishu407@gmail.com')
      setEmailCopied(true)
      setTimeout(() => setEmailCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy email:', error)
    }
  }

  return (
    <section id="contact" className="section-shell">
      <div className="section-heading">
        <span className="section-kicker">Contact</span>
        <h2 className="section-title">Let&apos;s build something useful together.</h2>
        <p className="section-copy">
          I&apos;m open to software developer roles across backend, full-stack, and AI-driven products, and to teams working on strong engineering problems.
        </p>
        <div className="section-rule" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card p-8"
        >
          <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.2em] text-accent">
            Reach Out
          </p>
          <h3 className="mt-3 text-3xl font-semibold text-ink">Available for the next meaningful opportunity.</h3>
          <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
            If you&apos;re hiring, collaborating on a project, or just want to discuss software engineering, I&apos;d be happy to connect. The quickest way to reach me is by email.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {contactMethods.map((method) => {
              const content = (
                <div className="rounded-2xl border border-line bg-surface-muted p-5 transition-colors duration-300 hover:border-accent">
                  <div className="flex items-center gap-4">
                    <div className="icon-tile h-11 w-11">
                      <method.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.2em] text-faint">
                        {method.label}
                      </p>
                      <p className="mt-2 text-sm font-medium leading-6 text-ink">
                        {method.value}
                      </p>
                    </div>
                  </div>
                </div>
              )

              if (!method.href) {
                return <div key={method.label}>{content}</div>
              }

              return (
                <a
                  key={method.label}
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {content}
                </a>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="glass-card flex flex-col justify-between p-8"
        >
          <div>
            <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.2em] text-accent">
              Quick Actions
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-ink">Simple ways to start a conversation.</h3>
          </div>

          <div className="mt-8 space-y-4">
            <a
              href="mailto:kumarinishu407@gmail.com?subject=Portfolio%20Inquiry&body=Hello%20Nishu,"
              className="btn-primary w-full"
            >
              Send an Email
            </a>
            <button
              onClick={copyEmailToClipboard}
              className="btn-ghost w-full"
            >
              {emailCopied ? (
                <>
                  <FaCheck className="h-4 w-4" />
                  Copied Email
                </>
              ) : (
                <>
                  <FaCopy className="h-4 w-4" />
                  Copy Email Address
                </>
              )}
            </button>
          </div>

          <div className="mt-10 border-t border-line pt-6">
            <p className="font-display text-base font-semibold text-ink">Nishu Kumari</p>
            <p className="mt-1.5 text-sm leading-6 text-muted">
              Software Developer &mdash; Backend, Full-Stack, and Applied AI
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
