import { useTranslation } from 'react-i18next'

export default function About() {
  const { t } = useTranslation()

  return (
    <section className="about" id="about">
      <div className="max-width">
        <h2 className="title">{t('about.title')}</h2>
        <div className="about-content">
          <div className="colum left">
            <img src={`${import.meta.env.BASE_URL}img/profile-1.jpeg`} alt="Foto de perfil" />
          </div>
          <div className="column right">
            <div className="text">
              {t('about.intro')} <span>{t('about.introSpan')}</span>
            </div>
            <p>
              {t('about.p1')}<br /><br />
              {t('about.p2')}<br /><br />
              {t('about.p3')}<br /><br />
              {t('about.p4')}
            </p>
            <a href="#">{t('about.cv')}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
