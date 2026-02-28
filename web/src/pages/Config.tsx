import { useTranslation } from 'react-i18next'

export default function Config() {
  const { t } = useTranslation()

  const configSections = [
    {
      title: '基础配置',
      items: [
        { key: 'new_task_system_enabled', type: 'boolean', default: 'false', desc: '启用新任务系统 (TaskCreate/TaskUpdate)' },
        { key: 'default_run_agent', type: 'string', default: '"sisyphus"', desc: '默认运行 Agent' },
        { key: 'hashline_edit', type: 'boolean', default: 'true', desc: '启用哈希行编辑' },
        { key: 'model_fallback', type: 'boolean', default: 'false', desc: '启用模型错误回退' },
        { key: 'auto_update', type: 'boolean', default: 'true', desc: '自动检查更新' },
      ],
    },
    {
      title: '禁用配置',
      items: [
        { key: 'disabled_mcps', type: 'array', default: '[]', desc: '禁用的 MCPs 列表' },
        { key: 'disabled_agents', type: 'array', default: '[]', desc: '禁用的 Agents 列表' },
        { key: 'disabled_skills', type: 'array', default: '[]', desc: '禁用的 Skills 列表' },
        { key: 'disabled_hooks', type: 'array', default: '[]', desc: '禁用的 Hooks 列表' },
        { key: 'disabled_commands', type: 'array', default: '[]', desc: '禁用的命令列表' },
        { key: 'disabled_tools', type: 'array', default: '[]', desc: '禁用的工具列表' },
      ],
    },
  ]

  const agentFields = [
    { key: 'model', type: 'string', desc: '模型标识符' },
    { key: 'variant', type: 'string', desc: '模型变体 (high, max, xhigh)' },
    { key: 'temperature', type: 'number', desc: '温度参数 (0-2)' },
    { key: 'top_p', type: 'number', desc: 'Top P 参数 (0-1)' },
    { key: 'maxTokens', type: 'number', desc: '最大令牌数' },
    { key: 'thinking', type: 'object', desc: '扩展思考配置' },
    { key: 'reasoningEffort', type: 'string', desc: '推理努力 (low/medium/high/xhigh)' },
    { key: 'prompt_append', type: 'string', desc: '追加到系统提示词' },
    { key: 'skills', type: 'array', desc: '注入的技能列表' },
    { key: 'tools', type: 'object', desc: '工具权限' },
    { key: 'mode', type: 'string', desc: '运行模式 (subagent/primary/all)' },
    { key: 'disable', type: 'boolean', desc: '禁用此 Agent' },
    { key: 'fallback_models', type: 'array', desc: '备用模型列表' },
  ]

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>{t('config.title')}</h1>
          <p>{t('config.subtitle')}</p>
          <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>{t('config.desc')}</p>
        </div>

        <div className="config-intro">
          <h2>配置文件位置</h2>
          <div className="config-locations">
            <div className="config-location">
              <h4>项目级</h4>
              <code>./.opencode/config.yaml</code>
            </div>
            <div className="config-location">
              <h4>用户级</h4>
              <code>~/.opencode/config.yaml</code>
            </div>
          </div>
          <p className="config-priority">优先级：项目级 {'>'} 用户级</p>
        </div>

        {configSections.map((section) => (
          <div key={section.title} className="config-section">
            <h3>{section.title}</h3>
            <table className="config-table">
              <thead>
                <tr>
                  <th>配置项</th>
                  <th>类型</th>
                  <th>默认值</th>
                  <th>说明</th>
                </tr>
              </thead>
              <tbody>
                {section.items.map((item) => (
                  <tr key={item.key}>
                    <td><code>{item.key}</code></td>
                    <td><span className="type-badge">{item.type}</span></td>
                    <td><code className="default-value">{item.default}</code></td>
                    <td>{item.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}

        <div className="config-section">
          <h3>Agent 配置字段</h3>
          <table className="config-table">
            <thead>
              <tr>
                <th>字段</th>
                <th>类型</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              {agentFields.map((field) => (
                <tr key={field.key}>
                  <td><code>{field.key}</code></td>
                  <td><span className="type-badge">{field.type}</span></td>
                  <td>{field.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="config-example-full">
          <h3>完整配置示例</h3>
          <pre className="full-config">
{`# ~/.opencode/config.yaml

# ====================
# 基础配置
# ====================
new_task_system_enabled: false
default_run_agent: "sisyphus"
hashline_edit: true
model_fallback: false
auto_update: true

# ====================
# 禁用配置
# ====================
disabled_mcps: []
disabled_agents: []
disabled_skills: []
disabled_hooks: []
disabled_commands: []
disabled_tools: []

# ====================
# Agent 配置
# ====================
agents:
  sisyphus:
    model: "anthropic/claude-opus-4-6"
    variant: "high"
    temperature: 0.7
    thinking:
      type: "enabled"
      budgetTokens: 32000
    prompt_append: |
      # 额外指令...

  hephaestus:
    model: "openai/gpt-5.3-codex"
    variant: "xhigh"
    allow_non_gpt_model: false
    ultrawork:
      model: "anthropic/claude-opus-4-6"
    skills:
      - test-driven-development
      - systematic-debugging

  prometheus:
    model: "anthropic/claude-sonnet-4-6"

# ====================
# Category 配置
# ====================
categories:
  deep:
    model: "anthropic/claude-opus-4-6"
    variant: "high"
    reasoningEffort: "high"

  quick:
    model: "anthropic/claude-sonnet-4-6"
    temperature: 0.3

# ====================
# 功能配置
# ====================
ralph_loop:
  enabled: true
  max_iterations: 100
  completion_promise: "DONE"

background_task:
  enabled: true
  max_parallel: 5

runtime_fallback:
  enabled: true
  retry_on_errors: [400, 429, 500]
  timeout_seconds: 30

notification:
  enabled: true
  on_complete: true
  on_error: true

tmux:
  enabled: false

websearch:
  enabled: true
  default_engine: "exa"

# ====================
# 实验性功能
# ====================
experimental:
  new_task_system_enabled: false`}
          </pre>
        </div>

        <div className="config-verify">
          <h3>验证配置</h3>
          <code className="verify-command">opencode doctor</code>
          <p>检查配置语法和有效性</p>
        </div>
      </div>
    </div>
  )
}
