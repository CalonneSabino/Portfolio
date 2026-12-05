import { useTranslation } from 'react-i18next'

export default function Home() {
  const { t } = useTranslation()

  return (
    <section className="home" id="home">
      <div className="max-width">
        <div className="home-content">
          <div className="logo">
            <img src="/img/header-img.svg" alt="Astronauta" className="animated-logo" />
          </div>
          <div className="text1">{t('home.greeting')}</div>
          <div className="text2">{t('home.name')}</div>
          <div className="text3">
            {t('home.role')} <span>{t('home.roleSpan')}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
