import { motion } from 'framer-motion'

export interface StepData {
  key: string
  name: string
  desc: string
  icon: string
  color: string
  row: 0 | 1
}

interface Props {
  step: StepData
  index: number
}

const stepVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.12, ease: 'easeOut' as const },
  }),
}

export default function WorkflowStep({ step, index }: Props) {
  return (
    <motion.div
      className="workflow-step"
      style={{ '--step-color': step.color } as React.CSSProperties}
      variants={stepVariants}
      custom={index}
      aria-label={`${step.name}: ${step.desc}`}
    >
      <div className="step-icon-wrap">
        <i className={step.icon} aria-hidden="true"></i>
      </div>
      <div className="step-body">
        <span className="step-name">{step.name}</span>
        <span className="step-desc">{step.desc}</span>
      </div>
      <span className="step-number" aria-hidden="true">{index + 1}</span>
    </motion.div>
  )
}
