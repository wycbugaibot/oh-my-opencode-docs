import { useTranslation } from 'react-i18next'

export default function Commands() {
  const { t } = useTranslation()

  const commands = [
    { key: 'ultrawork' },
    { key: 'ralphLoop' },
    { key: 'refactor' },
    { key: 'initDeep' },
  ]

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>{t('commands.title')}</h1>
          <p>{t('commands.subtitle')}</p>
          <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>{t('commands.desc')}</p>
        </div>

        <div className="commands-list">
          {commands.map((cmd) => (
            <div key={cmd.key} className="command-item">
              <h3>{t(`commands.list.${cmd.key}.title`)}</h3>
              <p className="desc">{t(`commands.list.${cmd.key}.desc`)}</p>
              <code>{t(`commands.list.${cmd.key}.usage`)}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
