import { useTranslation } from 'react-i18next'

export default function Categories() {
  const { t } = useTranslation()

  const categories = [
    {
      name: 'quick',
      model: 'claude-haiku-4-5',
      variant: '',
      desc: '简单快速任务',
      prompt: `Efficient execution mindset:
- Fast, focused, minimal overhead
- Get to the point immediately
- No over-engineering

THIS CATEGORY USES A LESS CAPABLE MODEL. 
Your prompt MUST be EXHAUSTIVELY EXPLICIT.`,
      scenarios: ['单文件修改', '拼写错误修正', '简单函数实现', '配置修改'],
    },
    {
      name: 'deep',
      model: 'gpt-5.3-codex',
      variant: 'medium',
      desc: '自主问题解决',
      prompt: `AUTONOMOUS EXECUTION MINDSET:
- You receive a GOAL, not step-by-step instructions
- Figure out HOW to achieve the goal yourself
- Thorough research before any action
- Explore codebase extensively (5-15 minutes)`,
      scenarios: ['Bug 修复', '新功能实现', '代码重构', '复杂问题'],
    },
    {
      name: 'ultrabrain',
      model: 'gpt-5.3-codex',
      variant: 'xhigh',
      desc: '复杂逻辑推理',
      prompt: `DEEP LOGIC REASONING:
- BEFORE writing ANY code, SEARCH existing codebase
- Code MUST match project's existing conventions
- Write READABLE code that humans can understand
- Bias toward simplicity`,
      scenarios: ['系统架构设计', '核心算法实现', '性能优化', '技术选型'],
    },
    {
      name: 'visual-engineering',
      model: 'gemini-3.1-pro',
      variant: 'high',
      desc: '前端 UI 开发',
      prompt: `Design-first mindset:
- Bold aesthetic choices over safe defaults
- Unexpected layouts, asymmetry
- Distinctive typography
- Cohesive color palettes
- High-impact animations

AVOID: Generic fonts, purple gradients`,
      scenarios: ['新界面开发', 'UI 组件创建', '样式设计', '动画实现'],
    },
    {
      name: 'artistry',
      model: 'gemini-3.1-pro',
      variant: 'high',
      desc: '创意任务',
      prompt: `Artistic genius mindset:
- Push far beyond conventional boundaries
- Explore radical, unconventional directions
- Surprise and delight
- Rich detail and vivid expression`,
      scenarios: ['创意设计', '品牌设计', '艺术创作'],
    },
    {
      name: 'writing',
      model: 'kimi-k2.5',
      variant: '',
      desc: '文档写作',
      prompt: `ANTI-AI-SLOP RULES:
- NEVER use em dashes (—)
- Remove AI phrases: "delve", "certainly", "leverage"
- Use contractions naturally
- Vary sentence length
- Write like a human`,
      scenarios: ['文档编写', 'README 撰写', '技术文章'],
    },
    {
      name: 'unspecified-low',
      model: 'claude-sonnet-4-6',
      variant: '',
      desc: '中等任务',
      prompt: `Tasks that don't fit other categories, moderate effort required.`,
      scenarios: ['跨模块修改', '需要一定理解的变更'],
    },
    {
      name: 'unspecified-high',
      model: 'claude-opus-4-6',
      variant: 'max',
      desc: '高难度任务',
      prompt: `Tasks that don't fit other categories, high effort required.`,
      scenarios: ['系统级重构', '多模块协调', '高风险变更'],
    },
  ]

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>{t('categories.title')}</h1>
          <p>{t('categories.subtitle')}</p>
          <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>{t('categories.desc')}</p>
        </div>

        <div className="categories-detail">
          {categories.map((cat) => (
            <div key={cat.name} className="category-detail-card">
              <div className="category-header">
                <code className="category-name-large">{cat.name}</code>
                <div className="model-info">
                  <span className="model-label">Model:</span>
                  <code className="model-value">{cat.model}</code>
                  {cat.variant && <span className="variant-badge">{cat.variant}</span>}
                </div>
              </div>
              
              <p className="category-desc">{cat.desc}</p>
              
              <div className="category-section">
                <h4>Prompt Append</h4>
                <pre className="prompt-block">{cat.prompt}</pre>
              </div>
              
              <div className="category-section">
                <h4>适用场景</h4>
                <div className="scenario-tags">
                  {cat.scenarios.map((s) => (
                    <span key={s} className="scenario-tag">{s}</span>
                  ))}
                </div>
              </div>
              
              <div className="category-section">
                <h4>配置示例</h4>
                <pre className="config-example">
{categories[0] === cat ? `categories:
  ${cat.name}:
    model: "${cat.model}"${cat.variant ? `\n    variant: "${cat.variant}"` : ''}
    temperature: 0.7` : `categories:
  ${cat.name}:
    model: "${cat.model}"${cat.variant ? `\n    variant: "${cat.variant}"` : ''}`}
                </pre>
              </div>
            </div>
          ))}
        </div>

        <div className="category-flow">
          <h2>模型选择流程</h2>
          <div className="flow-diagram">
            <div className="flow-step">
              <span className="step-num">1</span>
              <p>用户输入任务</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <span className="step-num">2</span>
              <p>Sisyphus 分析</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <span className="step-num">3</span>
              <p>匹配 Category</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <span className="step-num">4</span>
              <p>选择模型</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <span className="step-num">5</span>
              <p>执行任务</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
