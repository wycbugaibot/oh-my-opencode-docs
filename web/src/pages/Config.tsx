import { useTranslation } from 'react-i18next'

export default function Config() {
  const { t } = useTranslation()

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>{t('config.title')}</h1>
          <p>{t('config.subtitle')}</p>
          <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>{t('config.desc')}</p>
        </div>

        <div className="agent-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h3 style={{ marginBottom: '20px' }}>配置文件位置</h3>
          <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2' }}>
            <li><strong>项目级:</strong> <code style={{ background: 'var(--code-bg)', color: '#abb2bf', padding: '4px 8px', borderRadius: '4px' }}>./.opencode/config.yaml</code></li>
            <li><strong>用户级:</strong> <code style={{ background: 'var(--code-bg)', color: '#abb2bf', padding: '4px 8px', borderRadius: '4px' }}>~/.opencode/config.yaml</code></li>
          </ul>

          <h3 style={{ margin: '32px 0 20px' }}>基本结构</h3>
          <pre style={{ 
            background: 'var(--code-bg)', 
            color: '#abb2bf', 
            padding: '20px', 
            borderRadius: '8px',
            overflow: 'x-auto',
            fontSize: '0.85rem',
            lineHeight: '1.6'
          }}>
{`agents:
  sisyphus:
    model: "anthropic/claude-opus-4-6"
  hephaestus:
    model: "openai/gpt-5.3-codex"

categories:
  deep:
    model: "anthropic/claude-opus-4-6"
  quick:
    model: "anthropic/claude-haiku-4-5"

ralph_loop:
  max_iterations: 100
  
tmux:
  enabled: false`}
          </pre>

          <h3 style={{ margin: '32px 0 20px' }}>验证配置</h3>
          <code style={{ 
            background: 'var(--code-bg)', 
            color: '#abb2bf', 
            padding: '12px 16px', 
            borderRadius: '6px',
            display: 'inline-block'
          }}>
            opencode doctor
          </code>
        </div>
      </div>
    </div>
  )
}
