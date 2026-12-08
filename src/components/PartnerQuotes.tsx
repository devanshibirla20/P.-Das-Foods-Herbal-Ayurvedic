import { Quote } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Reveal } from './Reveal'

export function PartnerQuotes() {
  const { t } = useTranslation()
  return (
    <section className="section testimonials-section">
      <div className="container">
        <Reveal className="section-heading">
          <p className="eyebrow">{t('trustBadge')}</p>
          <h2>{t('testimonialsTitle')}</h2>
          <p>{t('testimonialsIntro')}</p>
        </Reveal>
        <div className="quote-grid">
          {[0, 1, 2].map((item) => (
            <Reveal className="quote-placeholder" key={item}>
              <Quote size={22} aria-hidden="true" />
              <blockquote>{t('testimonialPlaceholder')}</blockquote>
              <span>{t('testimonialName')}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
