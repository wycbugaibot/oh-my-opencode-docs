import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function Home() {
  const { t } = useTranslation()

  const features = [
    {
      icon: '🤖',
      title: t('home.feature1.title'),
      desc: t('home.feature1.desc'),
      link: '/categories',
    },
    {
      icon: '👥',
      title: t('home.feature2.title'),
      desc: t('home.feature2.desc'),
      link: '/agents',
    },
    {
      icon: '⚡',
      title: t('home.feature3.title'),
      desc: t('home.feature3.desc'),
      link: '/commands',
    },
  ]

  const agents = [
    { name: 'Sisyphus', role: '主协调器', desc: '任务分配与团队协调' },
    { name: 'Hephaestus', role: '深度执行者', desc: '自主问题解决' },
    { name: 'Prometheus', role: '战略规划师', desc: '需求分析与计划制定' },
    { name: 'Oracle', role: '技术顾问', desc: '架构与方案建议' },
    { name: 'Librarian', role: '文档检索', desc: '知识库搜索' },
    { name: 'Explore', role: '代码探索', desc: '结构与依赖分析' },
  ]

  const categories = [
    { name: 'quick', model: 'claude-haiku', desc: '简单快速任务' },
    { name: 'deep', model: 'gpt-5.3-codex', desc: '自主问题解决' },
    { name: 'ultrabrain', model: 'gpt-5.3-codex', desc: '复杂逻辑推理' },
    { name: 'visual-engineering', model: 'gemini-3.1-pro', desc: '前端UI开发' },
  ]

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
            <a href="https://github.com/code-yeongyu/oh-my-opencode" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              GitHub
            </a>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="section-title">
            <h2>{t('home.features')}</h2>
          </div>
          <div className="features-grid">
            {features.map((feature) => (
              <Link key={feature.title} to={feature.link} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-dark">
        <div className="container">
          <div className="section-title">
            <h2>核心 Agent 团队</h2>
            <p>专业化分工的 AI 开发团队</p>
          </div>
          <div className="agents-preview">
            {agents.map((agent) => (
              <div key={agent.name} className="agent-preview-card">
                <h4>{agent.name}</h4>
                <span className="agent-role-tag">{agent.role}</span>
                <p>{agent.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '40px' }}>
            <Link to="/agents" className="btn btn-outline">查看详情 →</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="section-title">
            <h2>智能模型选择</h2>
            <p>根据任务类型自动选择最佳模型</p>
          </div>
          <div className="categories-preview">
            {categories.map((cat) => (
              <div key={cat.name} className="category-card">
                <code className="category-name">{cat.name}</code>
                <span className="category-model">{cat.model}</span>
                <p>{cat.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '40px' }}>
            <Link to="/categories" className="btn btn-outline">查看所有 Category →</Link>
          </div>
        </div>
      </section>

      <section className="section-gradient">
        <div className="container">
          <div className="section-title" style={{ color: 'white' }}>
            <h2>快速开始</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>一行命令启动 AI 开发团队</p>
          </div>
          <div className="code-block">
            <pre><code>{`# 安装后，只需输入：
ultrawork 帮我构建一个用户认证系统

# 或者启动自循环模式
ralph-loop 修复项目中所有 ESLint 警告`}</code></pre>
          </div>
          <div className="text-center" style={{ marginTop: '40px' }}>
            <Link to="/commands" className="btn btn-white">查看所有命令 →</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
