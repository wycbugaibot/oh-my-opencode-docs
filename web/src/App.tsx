import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Home from './pages/Home'
import Agents from './pages/Agents'
import Categories from './pages/Categories'
import Commands from './pages/Commands'
import Hooks from './pages/Hooks'
import Config from './pages/Config'

function App() {
  const { t, i18n } = useTranslation()
  const location = useLocation()

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'zh' ? 'en' : 'zh')
  }

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="logo">
            <div className="logo-icon">O</div>
            <span>Oh My OpenCode</span>
          </Link>
          
          <nav className="nav">
            <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
              {t('nav.home')}
            </Link>
            <Link to="/agents" className={`nav-link ${isActive('/agents') ? 'active' : ''}`}>
              {t('nav.agents')}
            </Link>
            <Link to="/categories" className={`nav-link ${isActive('/categories') ? 'active' : ''}`}>
              {t('nav.categories')}
            </Link>
            <Link to="/commands" className={`nav-link ${isActive('/commands') ? 'active' : ''}`}>
              {t('nav.commands')}
            </Link>
            <Link to="/hooks" className={`nav-link ${isActive('/hooks') ? 'active' : ''}`}>
              {t('nav.hooks')}
            </Link>
            <Link to="/config" className={`nav-link ${isActive('/config') ? 'active' : ''}`}>
              {t('nav.config')}
            </Link>
            <a href="https://github.com/code-yeongyu/oh-my-opencode" target="_blank" rel="noopener noreferrer" className="nav-link">
              GitHub
            </a>
            <button onClick={toggleLang} className="lang-switch">
              {i18n.language === 'zh' ? 'EN' : '中文'}
            </button>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/agents" element={<Agents />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/commands" element={<Commands />} />
          <Route path="/hooks" element={<Hooks />} />
          <Route path="/config" element={<Config />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container">
          <p>{t('footer.desc')}</p>
        </div>
      </footer>
    </div>
  )
}

export default App
