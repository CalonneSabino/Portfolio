import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const stats = [
  { key: 'stacks',   value: '100+', icon: 'fas fa-layer-group',  color: '#623CE4' },
  { key: 'accounts', value: '9',    icon: 'fab fa-aws',           color: '#FF9900' },
  { key: 'projects', value: '570+', icon: 'fab fa-gitlab',        color: '#FC6D26' },
  { key: 'catalogs', value: '19',   icon: 'fas fa-cogs',          color: '#7834b8' },
  { key: 'envs',     value: '4',    icon: 'fas fa-server',        color: '#326CE5' },
  { key: 'commits',  value: '673',  icon: 'fas fa-code-commit',   color: '#22C55E' },
]

const areaIcons: Record<string, string> = {
  infra:     'fas fa-cloud',
  cicd:      'fas fa-infinity',
  security:  'fas fa-shield-alt',
  incident:  'fas fa-fire-extinguisher',
  observ:    'fas fa-chart-area',
  finops:    'fas fa-tags',
  streaming: 'fas fa-film',
}

const fadeUp = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

export default function Contributions() {
  const { t } = useTranslation()
  const areas = t('contributions.areas', { returnObjects: true }) as { key: string; label: string }[]

  return (
    <section className="contributions" id="contributions" aria-label={t('contributions.title')}>
      <div className="max-width">
        <motion.h2
          className="title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {t('contributions.title')}
        </motion.h2>

        {/* Stats */}
        <motion.p
          className="contributions-label"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {t('contributions.statsLabel')}
        </motion.p>

        <motion.div
          className="contributions-stats"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {stats.map((s) => (
            <motion.div
              key={s.key}
              className="stat-card"
              style={{ '--stat-color': s.color } as React.CSSProperties}
              variants={fadeUp}
            >
              <i className={s.icon} aria-hidden="true" />
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{t(`contributions.stats.${s.key}`)}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Areas */}
        <motion.p
          className="contributions-label"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          {t('contributions.areasLabel')}
        </motion.p>

        <motion.div
          className="contributions-areas"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {areas.map((area) => (
            <motion.span
              key={area.key}
              className="area-chip"
              variants={fadeUp}
            >
              <i className={areaIcons[area.key]} aria-hidden="true" />
              {area.label}
            </motion.span>
          ))}
        </motion.div>

        {/* International note */}
        <motion.div
          className="contributions-intl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <i className="fas fa-globe" aria-hidden="true" />
          <p>{t('contributions.intlNote')}</p>
        </motion.div>
      </div>
    </section>
  )
}
