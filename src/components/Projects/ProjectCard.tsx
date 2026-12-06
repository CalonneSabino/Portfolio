import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

export interface Project {
  id: string
  category: 'automation' | 'observability' | 'infrastructure' | 'security'
  tags: string[]
  status?: 'in-progress'
}

const categoryConfig = {
  automation:    { color: '#7834b8', icon: 'fas fa-robot' },
  observability: { color: '#F46800', icon: 'fas fa-chart-area' },
  infrastructure:{ color: '#326CE5', icon: 'fas fa-layer-group' },
  security:      { color: '#E00C1F', icon: 'fas fa-shield-alt' },
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useTranslation()
  const cfg = categoryConfig[project.category]

  return (
    <motion.div
      className="project-card"
      style={{ '--card-accent': cfg.color } as React.CSSProperties}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' as const }}
    >
      <div className="project-card-header">
        <i className={cfg.icon} style={{ color: cfg.color }} aria-hidden="true" />
        <span className="project-category" style={{ color: cfg.color }}>
          {t(`projects.items.${project.id}.category`)}
        </span>
        {project.status === 'in-progress' && (
          <span className="project-badge">{t('projects.inProgress')}</span>
        )}
      </div>

      <h3 className="project-title">{t(`projects.items.${project.id}.title`)}</h3>
      <p className="project-desc">{t(`projects.items.${project.id}.desc`)}</p>

      <div className="project-tags">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="project-tag"
            style={{ borderColor: cfg.color, color: cfg.color }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  )
}
