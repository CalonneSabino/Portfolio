import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import ProjectCard, { type Project } from './ProjectCard'

const projects: Project[] = [
  {
    id: 'pipeline-map',
    category: 'automation',
    tags: ['Python', 'GitLab REST API', 'GraphQL', 'GitLab CI'],
  },
  {
    id: 'runners-dashboard',
    category: 'observability',
    tags: ['Python', 'GitLab API', 'AWS ASG/EC2', 'MCP'],
  },
  {
    id: 'bastion-ssh',
    category: 'automation',
    tags: ['Bash', 'OpenSSH', 'Terraform', 'AWS EC2'],
  },
  {
    id: 'pipeline-orchestrator',
    category: 'infrastructure',
    tags: ['GitLab CI', 'Terraform', 'AWS', 'Azure', 'GCP'],
    status: 'in-progress',
  },
]

export default function Projects() {
  const { t } = useTranslation()

  return (
    <section className="projects" id="projects" aria-label={t('projects.title')}>
      <div className="max-width">
        <motion.h2
          className="title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {t('projects.title')}
        </motion.h2>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
