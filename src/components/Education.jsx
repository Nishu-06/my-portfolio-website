import { motion } from 'framer-motion'
import { FaGraduationCap } from 'react-icons/fa'

const Education = () => {
  const education = [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'Vellore Institute of Technology, Andhra Pradesh',
      period: 'Sep 2022 - Jun 2026',
      score: 'CGPA: 8.82',
    },
  ]

  return (
    <section id="education" className="section-shell">
      <div className="section-heading">
        <span className="section-kicker">Education</span>
        <h2 className="section-title">Computer science foundation from VIT Andhra Pradesh.</h2>
        <div className="section-rule" />
      </div>

      <div className="space-y-5">
        {education.map((item, index) => (
          <motion.div
            key={item.degree}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="glass-card card-hover p-6 md:p-8"
          >
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
              <div className="flex items-start gap-4">
                <div className="icon-tile h-14 w-14">
                  <FaGraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-ink md:text-2xl">{item.degree}</h3>
                  <p className="mt-2 text-base font-medium text-body">{item.institution}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-sm font-medium text-muted">
                <span className="meta-chip">
                  {item.period}
                </span>
                <span className="meta-chip">
                  {item.score}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Education
