import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import type { ISourceOptions } from '@tsparticles/engine'

const particlesOptions: ISourceOptions = {
  fullScreen: { enable: false },
  particles: {
    number: { value: 80, density: { enable: true, width: 800 } },
    color: { value: '#ffffff' },
    shape: { type: 'circle' },
    opacity: { value: 0.5 },
    size: { value: { min: 1, max: 5 } },
    links: { enable: true, distance: 150, color: '#ffffff', opacity: 0.4, width: 1 },
    move: { enable: true, speed: 6, direction: 'none', outModes: { default: 'out' } },
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: 'repulse' },
      onClick: { enable: true, mode: 'push' },
    },
    modes: { repulse: { distance: 200 }, push: { quantity: 4 } },
  },
  detectRetina: true,
}

export default function Services() {
  const { t } = useTranslation()
  const [engineReady, setEngineReady] = useState(false)

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => setEngineReady(true))
  }, [])

  const cards = [
    { key: 'frontend', icon: 'fa-solid fa-wand-magic-sparkles fa-beat' },
    { key: 'responsive', icon: 'fa-solid fa-crop-simple fa-beat' },
    { key: 'web', icon: 'fas fa-code fa-beat' },
  ]

  return (
    <section className="services" id="services">
      {engineReady && <Particles id="particles-js" options={particlesOptions} />}
      <div className="max-width">
        <h2 className="title">{t('services.title')}</h2>
        <div className="serv-content">
          {cards.map(({ key, icon }) => (
            <div className="card" key={key}>
              <div className="box">
                <i className={icon}></i>
                <div className="text">{t(`services.${key}.title`)}</div>
                <p>{t(`services.${key}.desc`)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
