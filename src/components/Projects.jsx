import { motion } from 'framer-motion'
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6'

const Projects = () => {
  const projects = [
    {
      title: 'TrackNPrep',
      tag: 'Smart Interview Preparation Platform',
      description:
        'A full-stack interview preparation platform that combines structured practice flows with LLM-powered question generation and adaptive feedback.',
      highlights: [
        'Built a full-stack interview preparation platform with REST APIs for question generation and answer evaluation.',
        'Engineered prompts and conversational workflows to integrate LLM APIs for question generation and adaptive feedback.',
        'Developed an AI mock-interview system that evaluates candidate responses and delivers personalized feedback.',
      ],
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'LLMs'],
      github: 'https://github.com/Nishu-06/TrackNPrep',
    },
    {
      title: 'AI-Powered Talent Scouting & Engagement Agent',
      tag: 'Recruiter Copilot and Engagement Agent',
      description: 'A recruiter copilot that turns job descriptions into ranked candidate shortlists with explainable summaries and AI-powered outreach.',
      highlights: [
        'Built a recruiter copilot that converts job descriptions into ranked candidate shortlists with explainable profile summaries.',
        'Designed backend APIs and prompt workflows for candidate matching and explainable profile summaries.',
        'Integrated OpenAI-powered outreach and built an analytics dashboard with candidate rankings and hiring insights.',
      ],
      tech: ['React.js', 'Node.js', 'Express.js', 'OpenAI API', 'MongoDB', 'Tailwind CSS'],
      github: 'https://github.com/Nishu-06/ai-talent-scouting-agent',
    },
  ]

  return (
    <section id="projects" className="section-shell">
      <div className="section-heading">
        <span className="section-kicker">Projects</span>
        <h2 className="section-title">Selected work that reflects how I build.</h2>
        <p className="section-copy">
          These projects highlight my work on interview preparation and AI-assisted recruiting, combining full-stack product flows with practical LLM features.
        </p>
        <div className="section-rule" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="glass-card card-hover flex h-full flex-col p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.2em] text-accent">
                  {project.tag}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-ink">{project.title}</h3>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-line bg-surface-muted text-body transition-colors duration-300 hover:border-accent hover:text-accent"
                aria-label={`Open ${project.title} GitHub repository`}
              >
                <FaArrowUpRightFromSquare className="h-4 w-4" />
              </a>
            </div>

            <p className="mt-5 text-sm leading-7 text-muted">{project.description}</p>

            <ul className="mt-6 space-y-3 text-sm leading-7 text-body">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3">
                  <span className="mt-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="chip font-mono !text-[0.65rem] !font-semibold uppercase tracking-[0.14em]"
                >
                  {item}
                </span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent"
            >
              <FaGithub className="h-4 w-4" />
              View repository
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Projects
