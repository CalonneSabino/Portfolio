import { useTranslation } from 'react-i18next'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'

const certificates = [
  { src: '/img/Certifcado-jd.png', alt: 'Certificado JD' },
  { src: '/img/php.png', alt: 'Certificado PHP' },
  { src: '/img/ctc.php.png', alt: 'Certificado CTC PHP' },
]

export default function Certificates() {
  const { t } = useTranslation()

  return (
    <section className="progress" id="certificates">
      <div className="max-width">
        <h2 className="title">{t('certificates.title')}</h2>
        <Swiper
          modules={[Navigation]}
          navigation
          loop
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1 },
            600: { slidesPerView: 2 },
            1000: { slidesPerView: 2 },
          }}
        >
          {certificates.map((cert) => (
            <SwiperSlide key={cert.src}>
              <div className="card">
                <img src={cert.src} alt={cert.alt} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
