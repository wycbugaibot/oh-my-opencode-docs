import { useTranslation } from 'react-i18next'

export default function Hooks() {
  const { t } = useTranslation()

  const hookCategories = [
    { name: '任务执行', hooks: ['ralph-loop', 'delegate-task-retry', 'agent-usage-reminder'] },
    { name: '上下文管理', hooks: ['context-window-monitor', 'compaction-context-injector', 'preemptive-compaction'] },
    { name: '模型控制', hooks: ['model-fallback', 'runtime-fallback', 'anthropic-context-window-limit-recovery'] },
    { name: '代码质量', hooks: ['comment-checker', 'hashline-edit', 'edit-error-recovery'] },
    { name: '会话管理', hooks: ['session-recovery', 'session-notification', 'todo-continuation-enforcer'] },
  ]

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>{t('hooks.title')}</h1>
          <p>{t('hooks.subtitle')}</p>
          <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>{t('hooks.desc')}</p>
        </div>

        <div className="agents-grid">
          {hookCategories.map((cat) => (
            <div key={cat.name} className="agent-card">
              <h3 style={{ marginBottom: '16px' }}>{cat.name}</h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {cat.hooks.map((hook) => (
                  <li key={hook} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                    <code style={{ color: 'var(--primary)' }}>{hook}</code>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
