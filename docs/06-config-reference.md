# 配置参考（完整版）

> 源码级别分析，基于 src/config/schema/ 目录下的 Zod schemas

## 配置结构概览

```yaml
# 根配置 (oh-my-opencode-config.ts)
oh-my-opencode:
  # 基础配置
  new_task_system_enabled: false
  default_run_agent: "sisyphus"
  
  # 禁用配置
  disabled_mcps: []
  disabled_agents: []
  disabled_skills: []
  disabled_hooks: []
  disabled_commands: []
  disabled_tools: []
  
  # 功能开关
  hashline_edit: true
  model_fallback: false
  auto_update: true
  
  # 子配置
  agents: {}
  categories: {}
  skills: {}
  ralph_loop: {}
  background_task: {}
  notification: {}
  babysitting: {}
  git_master: {}
  tmux: {}
  websearch: {}
  sisyphus: {}
  experimental: {}
```

---

## 完整配置项

### 1. 根配置项

**源码**: `src/config/schema/oh-my-opencode-config.ts`

```typescript
export const OhMyOpenCodeConfigSchema = z.object({
  // 启用新任务系统
  new_task_system_enabled: z.boolean().optional(),
  
  // 默认运行 Agent
  default_run_agent: z.string().optional(),
  
  // 禁用列表
  disabled_mcps: z.array(AnyMcpNameSchema).optional(),
  disabled_agents: z.array(z.string()).optional(),
  disabled_skills: z.array(BuiltinSkillNameSchema).optional(),
  disabled_hooks: z.array(z.string()).optional(),
  disabled_commands: z.array(BuiltinCommandNameSchema).optional(),
  disabled_tools: z.array(z.string()).optional(),
  
  // 功能开关
  hashline_edit: z.boolean().optional(),
  model_fallback: z.boolean().optional(),
  auto_update: z.boolean().optional(),
  
  // 子配置
  agents: AgentOverridesSchema.optional(),
  categories: CategoriesConfigSchema.optional(),
  skills: SkillsConfigSchema.optional(),
  ralph_loop: RalphLoopConfigSchema.optional(),
  // ... 更多
})
```

---

### 2. Agents 配置

**源码**: `src/config/schema/agent-overrides.ts`

```typescript
export const AgentOverrideConfigSchema = z.object({
  // 模型配置
  model: z.string().optional(),
  category: z.string().optional(),
  variant: z.string().optional(),
  
  // 生成参数
  temperature: z.number().min(0).max(2).optional(),
  top_p: z.number().min(0).max(1).optional(),
  maxTokens: z.number().optional(),
  
  // 扩展思考 (Anthropic)
  thinking: z.object({
    type: z.enum(["enabled", "disabled"]),
    budgetTokens: z.number().optional(),
  }).optional(),
  
  // 推理努力 (OpenAI)
  reasoningEffort: z.enum(["low", "medium", "high", "xhigh"]).optional(),
  
  // 文本详细程度
  textVerbosity: z.enum(["low", "medium", "high"]).optional(),
  
  // 提示词
  prompt: z.string().optional(),
  prompt_append: z.string().optional(),
  
  // 技能
  skills: z.array(z.string()).optional(),
  
  // 工具权限
  tools: z.record(z.string(), z.boolean()).optional(),
  
  // 运行模式
  mode: z.enum(["subagent", "primary", "all"]).optional(),
  
  // 禁用
  disable: z.boolean().optional(),
  
  // 备用模型
  fallback_models: FallbackModelsSchema.optional(),
  
  // ultrawork 专用
  ultrawork: z.object({
    model: z.string().optional(),
    variant: z.string().optional(),
  }).optional(),
  
  // 压缩专用
  compaction: z.object({
    model: z.string().optional(),
    variant: z.string().optional(),
  }).optional(),
})
```

#### Agent 列表

```yaml
agents:
  sisyphus: {}         # 主协调器
  hephaestus: {}       # 深度执行者
  prometheus: {}       # 规划师
  oracle: {}           # 顾问
  librarian: {}        # 文档检索
  explore: {}          # 代码探索
  atlas: {}            # 任务执行
  build: {}            # 构建
  plan: {}             # 计划
  "sisyphus-junior": {}  # Sisyphus 初级版
  metis: {}            # Metis
  momus: {}            # Momus
```

---

### 3. Categories 配置

**源码**: `src/config/schema/categories.ts`

```typescript
export const CategoryConfigSchema = z.object({
  description: z.string().optional(),
  model: z.string().optional(),
  fallback_models: FallbackModelsSchema.optional(),
  variant: z.string().optional(),
  temperature: z.number().min(0).max(2).optional(),
  top_p: z.number().min(0).max(1).optional(),
  maxTokens: z.number().optional(),
  thinking: z.object({
    type: z.enum(["enabled", "disabled"]),
    budgetTokens: z.number().optional(),
  }).optional(),
  reasoningEffort: z.enum(["low", "medium", "high", "xhigh"]).optional(),
  textVerbosity: z.enum(["low", "medium", "high"]).optional(),
  tools: z.record(z.string(), z.boolean()).optional(),
  prompt_append: z.string().optional(),
  max_prompt_tokens: z.number().int().positive().optional(),
  is_unstable_agent: z.boolean().optional(),
  disable: z.boolean().optional(),
})
```

#### 内置 Categories

```yaml
categories:
  quick: {}              # claude-haiku-4-5
  deep: {}               # gpt-5.3-codex (medium)
  ultrabrain: {}         # gpt-5.3-codex (xhigh)
  visual-engineering: {} # gemini-3.1-pro (high)
  artistry: {}           # gemini-3.1-pro (high)
  writing: {}            # kimi-k2.5
  unspecified-low: {}    # claude-sonnet-4-6
  unspecified-high: {}   # claude-opus-4-6 (max)
```

---

### 4. Ralph Loop 配置

**源码**: `src/config/schema/ralph-loop.ts`

```typescript
export const RalphLoopConfigSchema = z.object({
  enabled: z.boolean().optional(),
  max_iterations: z.number().optional(),
  completion_promise: z.string().optional(),
})
```

```yaml
ralph_loop:
  enabled: true
  max_iterations: 100
  completion_promise: "DONE"
```

---

### 5. Background Task 配置

**源码**: `src/config/schema/background-task.ts`

```typescript
export const BackgroundTaskConfigSchema = z.object({
  enabled: z.boolean().optional(),
  max_parallel: z.number().optional(),
  notification: z.object({
    enabled: z.boolean().optional(),
    on_complete: z.boolean().optional(),
    on_error: z.boolean().optional(),
  }).optional(),
})
```

```yaml
background_task:
  enabled: true
  max_parallel: 5
  notification:
    enabled: true
    on_complete: true
    on_error: true
```

---

### 6. Runtime Fallback 配置

**源码**: `src/config/schema/runtime-fallback.ts`

```typescript
export const RuntimeFallbackConfigSchema = z.object({
  enabled: z.boolean().optional(),
  retry_on_errors: z.array(z.number()).optional(),
  timeout_seconds: z.number().optional(),
})
```

```yaml
runtime_fallback:
  enabled: true
  retry_on_errors: [400, 429, 500, 502, 503]
  timeout_seconds: 30
```

---

### 7. Skills 配置

**源码**: `src/config/schema/skills.ts`

```typescript
export const SkillsConfigSchema = z.object({
  // 技能配置
})
```

```yaml
skills:
  # 技能特定配置
```

---

### 8. Notification 配置

**源码**: `src/config/schema/notification.ts`

```typescript
export const NotificationConfigSchema = z.object({
  enabled: z.boolean().optional(),
  on_complete: z.boolean().optional(),
  on_error: z.boolean().optional(),
})
```

```yaml
notification:
  enabled: true
  on_complete: true
  on_error: true
```

---

### 9. Tmux 配置

**源码**: `src/config/schema/tmux.ts`

```typescript
export const TmuxConfigSchema = z.object({
  enabled: z.boolean().optional(),
  layout: z.string().optional(),
  main_pane_size: z.number().optional(),
  main_pane_min_width: z.number().optional(),
  agent_pane_min_width: z.number().optional(),
})
```

```yaml
tmux:
  enabled: false
  layout: "main-vertical"
  main_pane_size: 60
```

---

### 10. Websearch 配置

**源码**: `src/config/schema/websearch.ts`

```typescript
export const WebsearchConfigSchema = z.object({
  enabled: z.boolean().optional(),
  default_engine: z.string().optional(),
})
```

```yaml
websearch:
  enabled: true
  default_engine: "exa"
```

---

### 11. Git Master 配置

**源码**: `src/config/schema/git-master.ts`

```typescript
export const GitMasterConfigSchema = z.object({
  enabled: z.boolean().optional(),
  auto_commit: z.boolean().optional(),
  auto_push: z.boolean().optional(),
})
```

```yaml
git_master:
  enabled: true
  auto_commit: true
  auto_push: false
```

---

### 12. Experimental 配置

**源码**: `src/config/schema/experimental.ts`

```typescript
export const ExperimentalConfigSchema = z.object({
  new_task_system_enabled: z.boolean().optional(),
  // 更多实验性功能...
})
```

```yaml
experimental:
  new_task_system_enabled: false
```

---

## 完整配置示例

```yaml
# ~/.opencode/config.yaml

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
    tools:
      TaskCreate: true
      Glob: true
      Grep: true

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
    mode: "all"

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
  layout: "main-vertical"

websearch:
  enabled: true
  default_engine: "exa"

git_master:
  enabled: true
  auto_commit: true
  auto_push: false

# ====================
# 实验性功能
# ====================
experimental:
  new_task_system_enabled: false
```

---

## 配置文件位置

1. **项目级**: `./.opencode/config.yaml`
2. **用户级**: `~/.opencode/config.yaml`

优先级：项目级 > 用户级

---

## 验证配置

```bash
opencode doctor
```

检查配置语法和有效性。

---

## 环境变量

| 变量 | 说明 |
|------|------|
| `OPENCODE_DEFAULT_AGENT` | 默认 Agent |
| `OPENCODE_MODEL_FALLBACK` | 模型回退 |
| `OPENCODE_CONFIG_PATH` | 配置文件路径 |
