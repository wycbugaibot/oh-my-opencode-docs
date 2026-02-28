import { useTranslation } from 'react-i18next'

export default function Agents() {
  const { t } = useTranslation()

  const agents = [
    {
      key: 'sisyphus',
      icon: '🎯',
    },
    {
      key: 'hephaestus',
      icon: '🔨',
    },
    {
      key: 'prometheus',
      icon: '📋',
    },
    {
      key: 'oracle',
      icon: '🔮',
    },
    {
      key: 'librarian',
      icon: '📚',
    },
    {
      key: 'explore',
      icon: '🔍',
    },
  ]

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>{t('agents.title')}</h1>
          <p>{t('agents.subtitle')}</p>
        </div>

        <div className="agents-grid">
          {agents.map((agent) => (
            <div key={agent.key} className="agent-card">
              <span className="agent-role">{agent.icon}</span>
              <h3>{t(`agents.${agent.key}.title`)}</h3>
              <p>{t(`agents.${agent.key}.desc`)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
