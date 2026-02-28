import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function Home() {
  const { t } = useTranslation()

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>{t('home.title')}</h1>
          <p className="subtitle">{t('home.subtitle')}</p>
          <p className="description">{t('home.description')}</p>
          <div className="hero-buttons">
            <Link to="/agents" className="btn btn-primary">
              {t('home.quickStart')}
            </Link>
            <Link to="/categories" className="btn btn-secondary">
              {t('home.viewDocs')}
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="section-title">
            <h2>{t('home.features')}</h2>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>{t('home.feature1.title')}</h3>
              <p>{t('home.feature1.desc')}</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>{t('home.feature2.title')}</h3>
              <p>{t('home.feature2.desc')}</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>{t('home.feature3.title')}</h3>
              <p>{t('home.feature3.desc')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
