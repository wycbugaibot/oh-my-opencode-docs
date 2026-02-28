import { useTranslation } from 'react-i18next'

export default function Hooks() {
  const { t } = useTranslation()

  const hookCategories = [
    {
      name: '任务执行类',
      hooks: [
        { name: 'ralph-loop', desc: '自循环机制，持续执行直到完成', source: 'src/hooks/ralph-loop/' },
        { name: 'delegate-task-retry', desc: '任务执行失败时自动重试', source: 'src/hooks/delegate-task-retry/' },
        { name: 'agent-usage-reminder', desc: 'Agent 使用情况提醒', source: 'src/hooks/agent-usage-reminder/' },
      ],
    },
    {
      name: '上下文管理类',
      hooks: [
        { name: 'context-window-monitor', desc: '监控上下文窗口使用情况', source: 'src/hooks/context-window-monitor.ts' },
        { name: 'compaction-context-injector', desc: '压缩上下文时注入必要信息', source: 'src/hooks/compaction-context-injector/' },
        { name: 'preemptive-compaction', desc: '主动压缩上下文', source: 'src/hooks/preemptive-compaction/' },
      ],
    },
    {
      name: '模型控制类',
      hooks: [
        { name: 'model-fallback', desc: '模型错误时自动切换备用模型', source: 'src/hooks/model-fallback/' },
        { name: 'runtime-fallback', desc: '运行时错误回退', source: 'src/hooks/runtime-fallback/' },
        { name: 'anthropic-context-window-limit-recovery', desc: 'Anthropic 上下文限制恢复', source: 'src/hooks/anthropic-context-window-limit-recovery/' },
      ],
    },
    {
      name: '代码质量类',
      hooks: [
        { name: 'comment-checker', desc: '检查注释质量，防止 AI 风格', source: 'src/hooks/comment-checker/' },
        { name: 'hashline-edit', desc: '哈希行编辑，防止编辑过期代码', source: 'src/hooks/hashline-edit/' },
        { name: 'edit-error-recovery', desc: '编辑错误自动恢复', source: 'src/hooks/edit-error-recovery/' },
      ],
    },
    {
      name: '会话管理类',
      hooks: [
        { name: 'session-recovery', desc: '会话恢复，保存和恢复状态', source: 'src/hooks/session-recovery/' },
        { name: 'session-notification', desc: '会话通知', source: 'src/hooks/session-notification/' },
        { name: 'todo-continuation-enforcer', desc: '强制 Todo 追踪', source: 'src/hooks/todo-continuation-enforcer/' },
      ],
    },
    {
      name: '关键词检测类',
      hooks: [
        { name: 'keyword-detector', desc: '检测触发词如 ultrawork、ulw-loop', source: 'src/hooks/keyword-detector/' },
        { name: 'auto-slash-command', desc: '自动斜杠命令', source: 'src/hooks/auto-slash-command/' },
      ],
    },
  ]

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>{t('hooks.title')}</h1>
          <p>{t('hooks.subtitle')}</p>
          <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>{t('hooks.desc')}</p>
        </div>

        <div className="hooks-intro">
          <h2>Hook 是什么？</h2>
          <p>Hook 是注入到 OpenCode 生命周期中的扩展点，允许在特定时机执行自定义逻辑。</p>
          <div className="lifecycle-diagram">
            <div className="lifecycle-step">
              <span>Session Start</span>
            </div>
            <div className="lifecycle-arrow">→</div>
            <div className="lifecycle-step">
              <span>Message</span>
            </div>
            <div className="lifecycle-arrow">→</div>
            <div className="lifecycle-step">
              <span>Tool Execute</span>
            </div>
            <div className="lifecycle-arrow">→</div>
            <div className="lifecycle-step">
              <span>Agent Delegate</span>
            </div>
            <div className="lifecycle-arrow">→</div>
            <div className="lifecycle-step">
              <span>Session End</span>
            </div>
          </div>
        </div>

        <div className="hooks-categories">
          {hookCategories.map((cat) => (
            <div key={cat.name} className="hook-category">
              <h3>{cat.name}</h3>
              <div className="hooks-list">
                {cat.hooks.map((hook) => (
                  <div key={hook.name} className="hook-item">
                    <div className="hook-info">
                      <code className="hook-name">{hook.name}</code>
                      <p className="hook-desc">{hook.desc}</p>
                    </div>
                    <code className="hook-source">{hook.source}</code>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="hooks-config">
          <h2>配置 Hooks</h2>
          <div className="config-block">
            <pre>
{`# 禁用 Hooks
disabled_hooks:
  - "auto-update-checker"
  - "comment-checker"

# 完整配置示例
hooks:
  context_window_monitor:
    threshold: 0.8
  model_fallback:
    enabled: true
    retry_on_errors: [400, 429, 500]`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}
