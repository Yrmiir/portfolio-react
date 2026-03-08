import { heroData } from '../data.js'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg"></div>
      <div className="hero__inner">
        <div className="hero__top">
          <blockquote className="hero__quote">
            <span className="hero__quote-mark hero__quote-mark--top" aria-hidden="true">
              <img src={heroData.quoteIcon} alt="" className="hero__quote-icon" />
              <img src={heroData.quoteIcon} alt="" className="hero__quote-icon" />
            </span>

            <h1 className="hero__title h1-regular">
              Привет, меня зовут <span className="h1-accent">Игорь</span> и я{' '}
              <span className="h1-accent">начинающий специалист</span> в сфере{' '}
              <span className="h1-accent">веб дизайна</span>.
              <br />
              Работаю с UI, типографикой и структурой сайтов
            </h1>

            <span className="hero__quote-mark hero__quote-mark--bottom" aria-hidden="true">
              <img src={heroData.quoteIcon} alt="" className="hero__quote-icon" />
              <img src={heroData.quoteIcon} alt="" className="hero__quote-icon" />
            </span>
          </blockquote>

          <div className="hero__avatar">
            <img src={heroData.photo} alt="Игорь" />
          </div>
        </div>

        <div className="hero__actions">
          {heroData.actions.map((action) => (
            <a key={action.href} href={action.href} className="btn btn--primary">
              {action.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
