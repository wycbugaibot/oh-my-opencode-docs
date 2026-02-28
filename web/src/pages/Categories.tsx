import { useTranslation } from 'react-i18next'

export default function Categories() {
  const { t } = useTranslation()

  const categories = [
    { key: 'quick', purpose: '简单任务', model: 'claude-haiku-4-5', features: '快速、便宜' },
    { key: 'deep', purpose: '自主问题解决', model: 'gpt-5.3-codex', features: '深度研究、执行' },
    { key: 'ultrabrain', purpose: '复杂逻辑', model: 'gpt-5.3-codex', features: '强推理、高质量' },
    { key: 'visual-engineering', purpose: '前端/UI', model: 'gemini-3.1-pro', features: '创意、设计' },
    { key: 'artistry', purpose: '创意任务', model: 'gemini-3.1-pro', features: '艺术表达' },
    { key: 'unspecified-low', purpose: '中等任务', model: 'claude-sonnet-4-6', features: '通用' },
    { key: 'unspecified-high', purpose: '高难度任务', model: 'claude-opus-4-6', features: '最强能力' },
    { key: 'writing', purpose: '文档写作', model: 'kimi-k2.5', features: '中文优化' },
  ]

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>{t('categories.title')}</h1>
          <p>{t('categories.subtitle')}</p>
          <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>{t('categories.desc')}</p>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>{t('categories.table.purpose')}</th>
                <th>{t('categories.table.model')}</th>
                <th>{t('categories.table.features')}</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.key}>
                  <td><code>{cat.key}</code></td>
                  <td>{cat.purpose}</td>
                  <td><code>{cat.model}</code></td>
                  <td>{cat.features}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
