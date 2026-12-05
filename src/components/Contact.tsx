import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

interface FormState {
  name: string
  email: string
  message: string
}

export default function Contact() {
  const { t } = useTranslation()
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section className="contact" id="contact">
      <div className="max-width">
        <h2 className="title">{t('contact.title')}</h2>
        <div className="contact-content">
          <div className="column left">
            <div className="text">{t('contact.heading')}</div>
            <p>{t('contact.description')}</p>
            <div className="contact-info">
              <div className="info-item">
                <i className="fas fa-envelope"></i>
                <span>calonne.sabino@gmail.com</span>
              </div>
              <div className="info-item">
                <i className="fab fa-github"></i>
                <span>github.com/CalonneSabino</span>
              </div>
              <div className="info-item">
                <i className="fab fa-linkedin"></i>
                <span>linkedin.com/in/calonne</span>
              </div>
            </div>
          </div>
          <div className="column right">
            {sent ? (
              <div className="success-msg">
                <i className="fas fa-check-circle"></i>
                <p>{t('contact.successMsg')}</p>
                <button onClick={() => setSent(false)}>{t('contact.sendAnother')}</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="field">
                  <input
                    type="text"
                    placeholder={t('contact.namePlaceholder')}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="field">
                  <input
                    type="email"
                    placeholder={t('contact.emailPlaceholder')}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className="field">
                  <textarea
                    placeholder={t('contact.messagePlaceholder')}
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />
                </div>
                <button type="submit">{t('contact.send')}</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
