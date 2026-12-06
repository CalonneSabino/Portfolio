import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const navKeys = ['home', 'about', 'services', 'skills', 'devops', 'contributions', 'projects', 'contact'] as const

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [sticky, setSticky] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleLang = () => i18n.changeLanguage(i18n.language === 'pt' ? 'en' : 'pt')

  const logoText = sticky ? (
    <>Portfo<span>lio.</span></>
  ) : (
    <>Bem-<span>vindo.</span></>
  )

  return (
    <nav className={`navbar${sticky ? ' sticky' : ''}`} role="navigation" aria-label="Menu principal">
      <div className="max-width">
        <div className="logo">
          <a href="#" aria-label="Início">{logoText}</a>
        </div>

        <ul className={`menu${menuOpen ? ' active' : ''}`} role="list">
          {navKeys.map((key) => (
            <li key={key} role="listitem">
              <a href={`#${key}`} onClick={() => setMenuOpen(false)}>
                {t(`nav.${key}`)}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <button
            className="lang-toggle"
            onClick={toggleLang}
            aria-label={`Switch to ${i18n.language === 'pt' ? 'English' : 'Português'}`}
            title={i18n.language === 'pt' ? 'Switch to English' : 'Mudar para Português'}
          >
            {i18n.language === 'pt' ? 'EN' : 'PT'}
          </button>

          <div
            className="menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setMenuOpen((prev) => !prev)}
          >
            <i className={`fa ${menuOpen ? 'fa-times' : 'fa-bars'}`} aria-hidden="true"></i>
          </div>
        </div>
      </div>
    </nav>
  )
}
