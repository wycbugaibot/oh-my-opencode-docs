import { useTranslation } from 'react-i18next'

export default function Agents() {
  const { t } = useTranslation()

  const agents = [
    {
      name: 'Sisyphus',
      icon: '🎯',
      role: '主协调器',
      desc: '整个系统的指挥官，负责理解用户意图、制定任务计划、分配任务给专业 Agent，并协调工作流程。',
      source: 'src/agents/sisyphus.ts',
      config: 'src/config/schema/sisyphus.ts',
      features: [
        '任务分解与规划',
        'Agent 选择与分配',
        '并行协调',
        'Todo/Task 进度追踪',
      ],
    },
    {
      name: 'Hephaestus',
      icon: '🔨',
      role: '深度工作者',
      desc: '自主的问题解决者，给目标不给步骤，自行探索代码库并端到端完成任务。',
      source: 'src/agents/hephaestus.ts',
      config: 'src/config/schema/agent-overrides.ts',
      features: [
        '目标导向执行',
        '深度代码研究',
        '端到端交付',
        '自主决策',
      ],
    },
    {
      name: 'Prometheus',
      icon: '📋',
      role: '战略规划师',
      desc: '采用面试式方法，通过提问了解真实需求，生成详细实施计划。',
      source: 'src/agents/prometheus/',
      config: 'src/config/schema/agent-overrides.ts',
      features: [
        '背景调研',
        '需求澄清',
        '依赖图生成',
        '并行计划制定',
      ],
    },
    {
      name: 'Oracle',
      icon: '🔮',
      role: '决策顾问',
      desc: '提供技术方案建议、方案对比分析、风险评估和最佳实践推荐。',
      source: 'src/agents/oracle.ts',
      config: 'src/config/schema/agent-overrides.ts',
      features: [
        '技术选型',
        '架构建议',
        '风险评估',
        '代码审查',
      ],
    },
    {
      name: 'Librarian',
      icon: '📚',
      role: '文档检索',
      desc: '专注于项目内部文档搜索、外部文档检索、代码注释理解。',
      source: 'src/agents/librarian.ts',
      config: 'src/config/schema/agent-overrides.ts',
      features: [
        '项目文档搜索',
        '外部文档检索',
        'README 分析',
        'API 文档查询',
      ],
    },
    {
      name: 'Explore',
      icon: '🔍',
      role: '代码探索',
      desc: '分析代码结构、追踪依赖关系、理解架构模式、识别关键组件。',
      source: 'src/agents/explore.ts',
      config: 'src/config/schema/agent-overrides.ts',
      features: [
        '文件结构分析',
        '依赖追踪',
        '模式识别',
        '组件定位',
      ],
    },
  ]

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>{t('agents.title')}</h1>
          <p>{t('agents.subtitle')}</p>
        </div>

        <div className="agents-detail">
          {agents.map((agent) => (
            <div key={agent.name} className="agent-detail-card">
              <div className="agent-header">
                <span className="agent-icon">{agent.icon}</span>
                <div>
                  <h3>{agent.name}</h3>
                  <span className="agent-role-badge">{agent.role}</span>
                </div>
              </div>
              
              <p className="agent-desc">{agent.desc}</p>
              
              <div className="agent-section">
                <h4>功能特点</h4>
                <ul className="feature-list">
                  {agent.features.map((f) => (
                    <li key={f}>✓ {f}</li>
                  ))}
                </ul>
              </div>
              
              <div className="agent-section">
                <h4>源码位置</h4>
                <code className="source-code">{agent.source}</code>
              </div>
              
              <div className="agent-section">
                <h4>配置示例</h4>
                <pre className="config-example">
{`agents:
  ${agent.name.toLowerCase()}:
    model: "anthropic/claude-opus-4-6"
    temperature: 0.7`}
                </pre>
              </div>
            </div>
          ))}
        </div>

        <div className="agent-architecture">
          <h2>Agent 协作架构</h2>
          <div className="arch-diagram">
            <div className="arch-node main">Sisyphus</div>
            <div className="arch-line"></div>
            <div className="arch-row">
              <div className="arch-node">Prometheus</div>
              <div className="arch-node">Hephaestus</div>
              <div className="arch-node">Oracle</div>
            </div>
            <div className="arch-line"></div>
            <div className="arch-row">
              <div className="arch-node small">Atlas</div>
              <div className="arch-node small">Explore</div>
              <div className="arch-node small">Librarian</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
