import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import WorkflowDiagram from './WorkflowDiagram'
import ToolCard, { type Tool } from './ToolCard'

const tools: Tool[] = [
  { name: 'Linux',        icon: 'fab fa-linux',         color: '#FCC624', category: 'OS / Server' },
  { name: 'Docker',       icon: 'fab fa-docker',        color: '#2496ED', category: 'Containerization' },
  { name: 'Kubernetes',   icon: 'fas fa-dharmachakra',  color: '#326CE5', category: 'Container Orchestration' },
  { name: 'Terraform',    icon: 'fas fa-layer-group',   color: '#623CE4', category: 'Infrastructure as Code' },
  { name: 'GitLab CI/CD', icon: 'fab fa-gitlab',        color: '#FC6D26', category: 'CI/CD Pipeline' },
  { name: 'Argo CD',      icon: 'fas fa-sync-alt',      color: '#0DADEA', category: 'GitOps / CD' },
  { name: 'AWS ECS',      icon: 'fab fa-aws',           color: '#FF9900', category: 'Container Orchestration' },
  { name: 'AWS EC2',      icon: 'fab fa-aws',           color: '#FF9900', category: 'Cloud Compute' },
  { name: 'Route 53',     icon: 'fas fa-globe',         color: '#8C4FFF', category: 'DNS Management' },
  { name: 'Cloudflare',   icon: 'fas fa-shield-alt',    color: '#F38020', category: 'CDN & Security' },
  { name: 'Grafana',      icon: 'fas fa-chart-area',    color: '#F46800', category: 'Observability' },
  { name: 'Prometheus',   icon: 'fas fa-fire',          color: '#E6522C', category: 'Metrics & Alerting' },
  { name: 'Zabbix',       icon: 'fas fa-bell',          color: '#CC0000', category: 'Monitoring' },
  { name: 'Falcon',       icon: 'fas fa-shield-halved', color: '#E00C1F', category: 'Endpoint Security' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function DevOps() {
  const { t } = useTranslation()

  return (
    <section className="devops" id="devops" aria-label={t('devops.title')}>
      <div className="max-width">
        <motion.h2
          className="title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {t('devops.title')}
        </motion.h2>

        <motion.p
          className="devops-description"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {t('devops.description')}
        </motion.p>

        <motion.h3
          className="devops-section-label"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          {t('devops.workflow.title')}
        </motion.h3>

        <WorkflowDiagram />

        <motion.h3
          className="devops-section-label"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          {t('devops.tools')}
        </motion.h3>

        <motion.div
          className="tools-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {tools.map((tool, i) => (
            <motion.div key={tool.name} variants={fadeUp}>
              <ToolCard tool={tool} index={i} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
