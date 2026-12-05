import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const devopsSkills = [
  { name: 'Linux',        icon: 'fab fa-linux',         color: '#FCC624' },
  { name: 'Docker',       icon: 'fab fa-docker',        color: '#2496ED' },
  { name: 'Terraform',    icon: 'fas fa-layer-group',   color: '#623CE4' },
  { name: 'GitLab CI/CD', icon: 'fab fa-gitlab',        color: '#FC6D26' },
  { name: 'Argo CD',      icon: 'fas fa-sync-alt',      color: '#0DADEA' },
  { name: 'AWS',          icon: 'fab fa-aws',           color: '#FF9900' },
  { name: 'Kubernetes',   icon: 'fas fa-dharmachakra',  color: '#326CE5' },
  { name: 'Grafana',      icon: 'fas fa-chart-area',    color: '#F46800' },
]

const devSkills = [
  { name: 'React',        icon: 'fab fa-react',         color: '#61DAFB' },
  { name: 'TypeScript',   icon: 'fas fa-code',          color: '#3178C6' },
  { name: 'JavaScript',   icon: 'fab fa-js',            color: '#F7DF1E' },
  { name: 'HTML / CSS',   icon: 'fab fa-html5',         color: '#E34F26' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function Skills() {
  const { t } = useTranslation()

  return (
    <section className="skills" id="skills">
      <div className="max-width">
        <h2 className="title">{t('skills.title')}</h2>
        <div className="skills-content">
          <div className="column left">
            <div className="text">{t('skills.heading')}</div>
            <p>
              {t('skills.p1')}<br />
              {t('skills.p2')}<br />
              {t('skills.p3')}
            </p>
            <a href="#">{t('skills.more')}</a>
          </div>
          <div className="column right">
            <p className="skills-category-label">{t('skills.labelDevOps')}</p>
            <motion.div
              className="skills-grid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {devopsSkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  className="skill-chip"
                  style={{ '--chip-color': skill.color } as React.CSSProperties}
                  variants={fadeUp}
                >
                  <i className={skill.icon}></i>
                  <span>{skill.name}</span>
                </motion.div>
              ))}
            </motion.div>

            <p className="skills-category-label" style={{ marginTop: '24px' }}>{t('skills.labelDev')}</p>
            <motion.div
              className="skills-grid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {devSkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  className="skill-chip"
                  style={{ '--chip-color': skill.color } as React.CSSProperties}
                  variants={fadeUp}
                >
                  <i className={skill.icon}></i>
                  <span>{skill.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
