import { motion } from 'framer-motion'

export interface Tool {
  name: string
  icon: string
  color: string
  category: string
}

const cardVariants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, delay: i * 0.07, ease: 'easeOut' as const },
  }),
}

export default function ToolCard({ tool, index }: { tool: Tool; index: number }) {
  return (
    <motion.div
      className="tool-card"
      style={{ '--tool-color': tool.color } as React.CSSProperties}
      variants={cardVariants}
      custom={index}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      aria-label={`${tool.name} — ${tool.category}`}
    >
      <i className={tool.icon} aria-hidden="true"></i>
      <span className="tool-name">{tool.name}</span>
      <span className="tool-category">{tool.category}</span>
    </motion.div>
  )
}
