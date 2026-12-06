import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

function useTyped(strings: string[], typeSpeed = 80, backSpeed = 45, pause = 1600) {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = strings[currentIndex]

    if (!isDeleting && displayText === current) {
      const t = setTimeout(() => setIsDeleting(true), pause)
      return () => clearTimeout(t)
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setCurrentIndex((prev) => (prev + 1) % strings.length)
      return
    }

    const speed = isDeleting ? backSpeed : typeSpeed
    const t = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? current.slice(0, displayText.length - 1)
          : current.slice(0, displayText.length + 1)
      )
    }, speed)

    return () => clearTimeout(t)
  }, [displayText, isDeleting, currentIndex, strings, typeSpeed, backSpeed, pause])

  return displayText
}

export default function Home() {
  const { t } = useTranslation()
  const strings = t('home.typedStrings', { returnObjects: true }) as string[]
  const typed = useTyped(strings)

  return (
    <section className="home" id="home">
      <div className="max-width">
        <div className="home-content">
          <div className="logo">
            <img src={`${import.meta.env.BASE_URL}img/header-img.svg`} alt="Astronauta" className="animated-logo" />
          </div>
          <div className="text1">{t('home.greeting')}</div>
          <div className="text2">{t('home.name')}</div>
          <div className="text3">
            {t('home.role')} <span className="typing">{typed}</span><span className="cursor">|</span>
          </div>
        </div>
      </div>
    </section>
  )
}
