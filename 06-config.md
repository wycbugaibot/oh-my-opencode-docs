# 配置参考

Oh My OpenCode 的配置文件位于 `~/.opencode/config.yaml`（项目级或用户级）。

## 配置结构

```yaml
# 基本配置
disabled_mcps: []        # 禁用的 MCP
disabled_agents: []      # 禁用的 Agent
disabled_skills: []      # 禁用的 Skills
disabled_hooks: []       # 禁用的 Hooks
disabled_commands: []    # 禁用的命令

# 模型配置
model_fallback: false    # 模型错误回退

# Agent 配置
agents: {}
categories: {}

# 高级配置
experimental: {}
skills: {}
ralph_loop: {}
background_task: {}
notification: {}
babysitting: {}
git_master: {}
tmux: {}
websearch: {}
```

## Agents 配置

### Sisyphus

```yaml
agents:
  sisyphus:
    model: "anthropic/claude-opus-4-6"
    variant: "high"
    temperature: 0.7
    thinking:
      type: "enabled"
      budgetTokens: 32000
```

### Hephaestus

```yaml
agents:
  hephaestus:
    model: "openai/gpt-5.3-codex"
    variant: "xhigh"
    allow_non_gpt_model: false  # 强制 GPT
    ultrawork:
      model: "anthropic/claude-opus-4-6"
```

### Prometheus

```yaml
agents:
  prometheus:
    model: "anthropic/claude-sonnet-4-6"
    temperature: 0.5
```

### Agent 通用字段

| 字段 | 类型 | 描述 |
|------|------|------|
| `model` | string | 模型标识 |
| `variant` | string | 模型变体 |
| `temperature` | number | 温度 (0-2) |
| `top_p` | number | Top P (0-1) |
| `maxTokens` | number | 最大令牌数 |
| `thinking` | object | 思考配置 |
| `reasoningEffort` | string | 推理努力 |
| `prompt_append` | string | 追加提示 |
| `tools` | object | 工具权限 |
| `disable` | boolean | 禁用此 Agent |
| `mode` | string | 模式 (subagent/primary/all) |

## Categories 配置

### 默认 Category

```yaml
categories:
  quick:
    model: "anthropic/claude-haiku-4-5"
  
  deep:
    model: "openai/gpt-5.3-codex"
    variant: "medium"
  
  ultrabrain:
    model: "openai/gpt-5.3-codex"
    variant: "xhigh"
  
  visual-engineering:
    model: "google/gemini-3.1-pro"
    variant: "high"
  
  writing:
    model: "kimi-for-coding/k2p5"
```

### Category 字段

| 字段 | 类型 | 描述 |
|------|------|------|
| `model` | string | 模型 |
| `variant` | string | 变体 |
| `description` | string | 描述 |
| `temperature` | number | 温度 |
| `top_p` | number | Top P |
| `maxTokens` | number | 最大令牌 |
| `thinking` | object | 思考配置 |
| `tools` | object | 工具权限 |
| `prompt_append` | string | 追加提示 |
| `disable` | boolean | 禁用 |

## Ralph Loop 配置

```yaml
ralph_loop:
  enabled: true
  max_iterations: 100
  completion_promise: "DONE"
```

## Background Task 配置

```yaml
background_task:
  enabled: true
  max_parallel: 5
  notification:
    enabled: true
    on_complete: true
    on_error: true
```

## Runtime Fallback 配置

```yaml
runtime_fallback:
  enabled: true
  retry_on_errors: [400, 429, 500]
  timeout_seconds: 30
```

## Tmux 配置

```yaml
tmux:
  enabled: false
  layout: "main-vertical"
  main_pane_size: 60
  main_pane_min_width: 120
  agent_pane_min_width: 40
```

## Websearch 配置

```yaml
websearch:
  enabled: true
  default_engine: "exa"
```

## 完整示例

```yaml
# oh-my-opencode 配置示例

# 禁用配置
disabled_mcps:
  - "some-mcp"
disabled_agents:
  - "prometheus"
disabled_skills:
  - "some-skill"
disabled_hooks:
  - "auto-update-checker"

# 模型回退
model_fallback: true

# Agent 配置
agents:
  sisyphus:
    model: "anthropic/claude-opus-4-6"
    temperature: 0.7
    thinking:
      type: "enabled"
      budgetTokens: 32000
  
  hephaestus:
    model: "openai/gpt-5.3-codex"
    variant: "xhigh"
    ultrawork:
      model: "anthropic/claude-opus-4-6"
  
  prometheus:
    model: "anthropic/claude-sonnet-4-6"

# Category 配置
categories:
  deep:
    model: "anthropic/claude-opus-4-6"
    variant: "high"
  
  quick:
    model: "anthropic/claude-sonnet-4-6"

# Ralph Loop
ralph_loop:
  max_iterations: 200
  completion_promise: "COMPLETE"

# 后台任务
background_task:
  enabled: true
  max_parallel: 3

# Tmux
tmux:
  enabled: true
  layout: "tiled"

# Runtime Fallback
runtime_fallback:
  enabled: true
  timeout_seconds: 60
```

## 环境变量

部分配置可通过环境变量设置：

| 变量 | 描述 |
|------|------|
| `OPENCODE_DEFAULT_AGENT` | 默认 Agent |
| `OPENCODE_MODEL_FALLBACK` | 模型回退 |

## 配置文件位置

1. **项目级**: `./.opencode/config.yaml`
2. **用户级**: `~/.opencode/config.yaml`

配置优先级：项目级 > 用户级

## 验证配置

```bash
opencode doctor
```

检查配置语法和有效性。
