import { useTranslation } from 'react-i18next'

export default function Commands() {
  const { t } = useTranslation()

  const commands = [
    {
      name: 'ultrawork',
      alias: 'ulw',
      category: '核心命令',
      desc: '启动完整的 AI 开发团队，Sisyphus 会自动分析任务、制定计划、分配给专业 Agent 并协调执行直到完成。',
      usage: 'ultrawork <任务描述>',
      example: 'ultrawork 帮我构建一个用户认证系统',
      params: [
        { name: 'task-description', desc: '任务描述' },
        { name: '--completion-promise', desc: '完成标记文本（默认: DONE）' },
        { name: '--max-iterations', desc: '最大迭代次数（默认: 100）' },
      ],
      workflow: [
        '1. Sisyphus 接收任务',
        '2. 分析意图并制定计划',
        '3. 启动相关 Agent',
        '4. 协调执行直到完成',
        '5. 输出完成标记',
      ],
    },
    {
      name: 'ralph-loop',
      alias: 'ulw-loop',
      category: '核心命令',
      desc: '自循环模式，Agent 会持续工作直到输出指定的完成标记，或达到最大迭代次数。',
      usage: 'ralph-loop <任务> [选项]',
      example: 'ralph-loop 修复项目中所有 ESLint 警告 --max-iterations=50',
      params: [
        { name: 'task', desc: '任务描述' },
        { name: '--completion-promise', desc: '完成标记（默认: DONE）' },
        { name: '--max-iterations', desc: '最大迭代次数' },
        { name: '--strategy', desc: '策略 (reset/continue)' },
      ],
      workflow: [
        '1. 启动循环',
        '2. 执行任务',
        '3. 检查完成标记',
        '4. 未完成则继续',
        '5. 完成则输出结果',
      ],
    },
    {
      name: '/refactor',
      alias: '',
      category: '重构命令',
      desc: '智能重构命令，使用 LSP 和 AST-Grep 进行精准的代码修改。',
      usage: '/refactor <目标> [选项]',
      example: '/refactor user-service --scope=module --strategy=safe',
      params: [
        { name: 'target', desc: '重构目标' },
        { name: '--scope', desc: '范围 (file/module/project)' },
        { name: '--strategy', desc: '策略 (safe/aggressive)' },
      ],
      workflow: [
        '1. 分析代码结构',
        '2. 识别重构点',
        '3. LSP 支持跳转',
        '4. AST-Grep 精准修改',
        '5. TDD 验证',
      ],
    },
    {
      name: '/init-deep',
      alias: '',
      category: '知识库',
      desc: '自动生成项目知识库，创建分层 AGENTS.md 文件。',
      usage: '/init-deep [选项]',
      example: '/init-deep --create-new --max-depth=3',
      params: [
        { name: '--create-new', desc: '创建新的知识库' },
        { name: '--max-depth', desc: '最大深度' },
      ],
      workflow: [
        '1. 分析项目结构',
        '2. 提取关键组件',
        '3. 生成依赖图',
        '4. 创建 AGENTS.md',
      ],
    },
    {
      name: '/start-work',
      alias: '',
      category: '执行命令',
      desc: '从 Prometheus 生成的计划开始执行任务。',
      usage: '/start-work [plan-name]',
      example: '/start-work auth-plan',
      params: [
        { name: 'plan-name', desc: '计划名称' },
      ],
      workflow: [
        '1. 加载计划',
        '2. 解析任务列表',
        '3. 按波次分配',
        '4. 监控进度',
      ],
    },
    {
      name: '/handoff',
      alias: '',
      category: '会话管理',
      desc: '创建会话交接文档，包含当前进度、待办事项和上下文摘要。',
      usage: '/handoff [goal]',
      example: '/handoff 完成用户模块',
      params: [
        { name: 'goal', desc: '目标描述' },
      ],
      workflow: [
        '1. 提取当前进度',
        '2. 列出待办事项',
        '3. 摘要关键上下文',
        '4. 生成交接文档',
      ],
    },
    {
      name: '/stop-continuation',
      alias: '',
      category: '会话管理',
      desc: '停止所有延续机制，包括 Ralph Loop、Todo 延续等。',
      usage: '/stop-continuation',
      example: '/stop-continuation',
      params: [],
      workflow: [
        '1. 停止 Ralph Loop',
        '2. 停止 Todo 延续',
        '3. 清理状态',
        '4. 允许正常结束',
      ],
    },
  ]

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>{t('commands.title')}</h1>
          <p>{t('commands.subtitle')}</p>
          <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>{t('commands.desc')}</p>
        </div>

        <div className="commands-detail">
          {commands.map((cmd) => (
            <div key={cmd.name} className="command-detail-card">
              <div className="command-header">
                <div className="command-title">
                  <h3>{cmd.name}</h3>
                  {cmd.alias && <span className="alias-tag">{cmd.alias}</span>}
                </div>
                <span className="category-tag">{cmd.category}</span>
              </div>
              
              <p className="command-desc">{cmd.desc}</p>
              
              <div className="command-section">
                <h4>用法</h4>
                <code className="usage-block">{cmd.usage}</code>
              </div>
              
              <div className="command-section">
                <h4>示例</h4>
                <code className="example-block">{cmd.example}</code>
              </div>
              
              {cmd.params.length > 0 && (
                <div className="command-section">
                  <h4>参数</h4>
                  <table className="params-table">
                    <thead>
                      <tr>
                        <th>参数</th>
                        <th>说明</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cmd.params.map((p) => (
                        <tr key={p.name}>
                          <td><code>{p.name}</code></td>
                          <td>{p.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              
              <div className="command-section">
                <h4>工作流程</h4>
                <ol className="workflow-list">
                  {cmd.workflow.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
