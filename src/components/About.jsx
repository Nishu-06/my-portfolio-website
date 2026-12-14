import { motion } from 'framer-motion'
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'

const About = () => {
  const quickFacts = [
    { label: 'Education', value: 'B.Tech in Computer Science and Engineering, VIT Andhra Pradesh (2026)' },
    { label: 'Core Stack', value: 'Java, Spring Boot, Apache Camel, IBM MQ, Docker, Azure DevOps, Ansible' },
    { label: 'Interests', value: 'Backend platforms, system integration, full-stack products, applied AI' },
  ]

  const contactInfo = [
    { icon: FaMapMarkerAlt, label: 'Location', value: 'Bangalore, India', href: null },
    { icon: FaEnvelope, label: 'Email', value: 'kumarinishu407@gmail.com', href: 'mailto:kumarinishu407@gmail.com' },
    { icon: FaPhone, label: 'Phone', value: '+91 9060745230', href: 'tel:+919060745230' },
  ]

  return (
    <section id="about" className="section-shell">
      <div className="section-heading">
        <span className="section-kicker">About</span>
        <h2 className="section-title">A developer focused on execution, clarity, and growth.</h2>
        <p className="section-copy">
          I build and support backend services and enterprise workflows, and bring that same practical approach to full-stack and AI-enabled products.
        </p>
        <div className="section-rule" />
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.25fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 md:p-10"
        >
          <div className="space-y-5 text-base leading-8 text-muted md:text-lg">
            <p>
              I&apos;m a software developer at Standard Chartered GBS, where I work on an enterprise EDM-to-LMS batch-processing application and Java services. My work spans backend processing, system integrations, containerized deployments, and CI/CD automation.
            </p>
            <p>
              My day-to-day stack includes Java, Spring Boot, Apache Camel, Hive JDBC, IBM MQ, Docker, Podman, Azure DevOps, Ansible, and JFrog Artifactory. I also build with JavaScript, Node.js, React, SQL, and databases including PostgreSQL, MySQL, Oracle, MongoDB, and Redis.
            </p>
            <p>
              Earlier roles at HackerEarth and UV Netware gave me experience in technical assessment engineering and B2B SaaS product development. I also build AI-enabled applications using LLMs, RAG, agentic workflows, prompt engineering, and OpenAI APIs.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="rounded-2xl border border-line bg-surface-muted p-5">
                <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.2em] text-accent">
                  {fact.label}
                </p>
                <p className="mt-3 text-sm leading-6 text-ink">{fact.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card p-8"
        >
          <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.2em] text-accent">
            Contact Snapshot
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-ink">Professional and easy to reach.</h3>
          <p className="mt-3 text-sm leading-7 text-muted">
            I&apos;m open to software engineering roles and opportunities where I can contribute across backend, full-stack, and AI-enabled product work.
          </p>

          <div className="mt-8 space-y-4">
            {contactInfo.map((item) => (
              <div key={item.label} className="flex items-start gap-4 rounded-2xl border border-line bg-surface-muted p-4">
                <div className="icon-tile h-12 w-12">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.2em] text-faint">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a href={item.href} className="mt-2 inline-block text-sm font-medium text-ink hover:text-accent">
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm font-medium text-ink">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
