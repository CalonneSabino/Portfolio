import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import WorkflowStep, { type StepData } from './WorkflowStep'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const arrowVariants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: { scaleX: 1, opacity: 1, transition: { duration: 0.3 } },
}

const stepMeta: Omit<StepData, 'name' | 'desc'>[] = [
  { key: 'gitlab',     icon: 'fab fa-gitlab',        color: '#FC6D26', row: 0 },
  { key: 'cicd',       icon: 'fas fa-cogs',          color: '#7834b8', row: 0 },
  { key: 'docker',     icon: 'fab fa-docker',        color: '#2496ED', row: 0 },
  { key: 'argocd',     icon: 'fas fa-sync-alt',      color: '#0DADEA', row: 0 },
  { key: 'aws',        icon: 'fab fa-aws',           color: '#FF9900', row: 1 },
  { key: 'cloudflare', icon: 'fas fa-shield-alt',    color: '#F38020', row: 1 },
  { key: 'production', icon: 'fas fa-rocket',        color: '#22C55E', row: 1 },
  { key: 'monitoring', icon: 'fas fa-chart-line',    color: '#E04B3A', row: 1 },
]

export default function WorkflowDiagram() {
  const { t } = useTranslation()

  const steps: StepData[] = stepMeta.map((meta) => ({
    ...meta,
    name: t(`devops.workflow.steps.${meta.key}.name`),
    desc: t(`devops.workflow.steps.${meta.key}.desc`),
  }))

  const row0 = steps.filter((s) => s.row === 0)
  const row1 = steps.filter((s) => s.row === 1).reverse()

  return (
    <motion.div
      className="workflow-diagram"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      role="list"
      aria-label={t('devops.workflow.title')}
    >
      {/* Row 1: left → right */}
      <div className="workflow-row">
        {row0.map((step, i) => (
          <div className="workflow-cell" key={step.key} role="listitem">
            <WorkflowStep step={step} index={i} />
            {i < row0.length - 1 && (
              <motion.div className="workflow-arrow right" variants={arrowVariants} aria-hidden="true">
                <i className="fas fa-chevron-right"></i>
              </motion.div>
            )}
          </div>
        ))}
        {/* Bend arrow */}
        <motion.div className="workflow-arrow bend" variants={arrowVariants} aria-hidden="true">
          <i className="fas fa-chevron-down"></i>
        </motion.div>
      </div>

      {/* Row 2: right → left (reversed visually) */}
      <div className="workflow-row reverse">
        {row1.map((step, i) => (
          <div className="workflow-cell" key={step.key} role="listitem">
            {i < row1.length - 1 && (
              <motion.div className="workflow-arrow left" variants={arrowVariants} aria-hidden="true">
                <i className="fas fa-chevron-left"></i>
              </motion.div>
            )}
            <WorkflowStep step={step} index={row0.length + (row1.length - 1 - i)} />
          </div>
        ))}
      </div>
    </motion.div>
  )
}
