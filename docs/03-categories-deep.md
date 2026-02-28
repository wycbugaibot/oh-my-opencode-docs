# Category 系统详解

> 源码级别分析，基于 src/config/schema/categories.ts 和 src/tools/delegate-task/constants.ts

## 什么是 Category？

Category 是 Oh My OpenCode 多模型编排的核心概念。每个 Category 代表一种任务类型，对应特定的：
- **模型** (model)
- **提示词** (prompt_append)
- **工具权限** (tools)
- **配置参数** (temperature, thinking 等)

---

## 8 种内置 Category

### 1. quick - 简单任务

**默认模型**: `claude-haiku-4-5`

**源码定义** (src/tools/delegate-task/constants.ts):

```typescript
export const QUICK_CATEGORY_PROMPT_APPEND = `<Category_Context>
You are working on SMALL / QUICK tasks.

Efficient execution mindset:
- Fast, focused, minimal overhead
- Get to the point immediately
- No over-engineering

THIS CATEGORY USES A LESS CAPABLE MODEL (claude-haiku-4-5).
Your prompt MUST be EXHAUSTIVELY EXPLICIT:
1. MUST DO: List every required action as atomic, numbered steps
2. MUST NOT DO: Explicitly forbid likely mistakes
3. EXPECTED OUTPUT: Describe exact success criteria
</Category_Context>`
```

**适用场景**:
- 单文件修改
- 拼写错误修正
- 简单函数实现
- 配置修改

**配置示例**:

```yaml
categories:
  quick:
    model: "anthropic/claude-haiku-4-5"
    temperature: 0.3
```

---

### 2. deep - 自主问题解决

**默认模型**: `gpt-5.3-codex` (variant: medium)

**源码定义**:

```typescript
export const DEEP_CATEGORY_PROMPT_APPEND = `<Category_Context>
You are working on GOAL-ORIENTED AUTONOMOUS tasks.

CRITICAL - AUTONOMOUS EXECUTION MINDSET:
You are NOT an interactive assistant. You are an autonomous problem-solver.

BEFORE making ANY changes:
1. SILENTLY explore the codebase extensively (5-15 minutes is normal)
2. Read related files, trace dependencies
3. Build a complete mental model

Autonomous executor mindset:
- You receive a GOAL, not step-by-step instructions
- Figure out HOW to achieve the goal yourself
- Thorough research before any action
</Category_Context>`
```

**适用场景**:
- Bug 修复需要理解多文件
- 新功能实现
- 代码重构
- 复杂问题解决

**配置示例**:

```yaml
categories:
  deep:
    model: "openai/gpt-5.3-codex"
    variant: "medium"
    reasoningEffort: "high"
```

---

### 3. ultrabrain - 复杂逻辑

**默认模型**: `gpt-5.3-codex` (variant: xhigh)

**源码定义**:

```typescript
export const ULTRABRAIN_CATEGORY_PROMPT_APPEND = `<Category_Context>
You are working on DEEP LOGIC REASONING / COMPLEX ARCHITECTURE tasks.

CRITICAL - CODE STYLE REQUIREMENTS:
1. BEFORE writing ANY code, SEARCH the existing codebase
2. Your code MUST match the project's existing conventions
3. Write READABLE code that humans can understand

Strategic advisor mindset:
- Bias toward simplicity
- Leverage existing code/patterns
- Prioritize developer experience
</Category_Context>`
```

**适用场景**:
- 系统架构设计
- 核心算法实现
- 性能优化
- 技术选型

**配置示例**:

```yaml
categories:
  ultrabrain:
    model: "openai/gpt-5.3-codex"
    variant: "xhigh"
    thinking:
      type: "enabled"
      budgetTokens: 64000
```

---

### 4. visual-engineering - 前端 UI

**默认模型**: `gemini-3.1-pro` (variant: high)

**源码定义**:

```typescript
export const VISUAL_CATEGORY_PROMPT_APPEND = `<Category_Context>
You are working on VISUAL/UI tasks.

Design-first mindset:
- Bold aesthetic choices over safe defaults
- Unexpected layouts, asymmetry
- Distinctive typography (avoid: Arial, Inter, Roboto)
- Cohesive color palettes with sharp accents
- High-impact animations with staggered reveals

AVOID: Generic fonts, purple gradients on white, predictable layouts.
</Category_Context>`
```

**适用场景**:
- 新界面开发
- UI 组件创建
- 样式设计
- 动画实现

**配置示例**:

```yaml
categories:
  visual-engineering:
    model: "google/gemini-3.1-pro"
    variant: "high"
```

---

### 5. artistry - 创意任务

**默认模型**: `gemini-3.1-pro` (variant: high)

**源码定义**:

```typescript
export const ARTISTRY_CATEGORY_PROMPT_APPEND = `<Category_Context>
You are working on HIGHLY CREATIVE / ARTISTIC tasks.

Artistic genius mindset:
- Push far beyond conventional boundaries
- Explore radical, unconventional directions
- Surprise and delight: unexpected twists
- Rich detail and vivid expression

Approach:
- Generate diverse, bold options first
- Embrace ambiguity and wild experimentation
</Category_Context>`
```

**适用场景**:
- 创意设计
- 品牌设计
- 艺术创作
- 突破性创新

---

### 6. writing - 文档写作

**默认模型**: `kimi-k2.5`

**源码定义**:

```typescript
export const WRITING_CATEGORY_PROMPT_APPEND = `<Category_Context>
You are working on WRITING / PROSE tasks.

Wordsmith mindset:
- Clear, flowing prose
- Appropriate tone and voice
- Engaging and readable

ANTI-AI-SLOP RULES (NON-NEGOTIABLE):
- NEVER use em dashes (—) or en dashes (–)
- Remove AI-sounding phrases: "delve", "certainly", "leverage", "utilize"
- Use contractions: "don't" not "do not"
- Vary sentence length
</Category_Context>`
```

**适用场景**:
- 文档编写
- README 撰写
- 技术文章
- 博客内容

**配置示例**:

```yaml
categories:
  writing:
    model: "kimi-for-coding/k2p5"
    textVerbosity: "high"
```

---

### 7. unspecified-low - 中等任务

**默认模型**: `claude-sonnet-4-6`

**适用场景**:
- 不适合其他分类的中等任务
- 跨模块修改
- 需要一定理解的代码变更

---

### 8. unspecified-high - 高难度任务

**默认模型**: `claude-opus-4-6` (variant: max)

**适用场景**:
- 系统级重构
- 多模块协调
- 高风险变更

---

## Category Schema 定义

**源码位置**: `src/config/schema/categories.ts`

```typescript
export const CategoryConfigSchema = z.object({
  // 人类可读的描述
  description: z.string().optional(),
  
  // 模型标识符
  model: z.string().optional(),
  
  // 备用模型列表
  fallback_models: FallbackModelsSchema.optional(),
  
  // 模型变体 (high, max, xhigh 等)
  variant: z.string().optional(),
  
  // 温度参数
  temperature: z.number().min(0).max(2).optional(),
  
  // Top P 参数
  top_p: z.number().min(0).max(1).optional(),
  
  // 最大令牌数
  maxTokens: z.number().optional(),
  
  // 扩展思考 (仅 Anthropic)
  thinking: z.object({
    type: z.enum(["enabled", "disabled"]),
    budgetTokens: z.number().optional(),
  }).optional(),
  
  // 推理努力 (仅 OpenAI)
  reasoningEffort: z.enum(["low", "medium", "high", "xhigh"]).optional(),
  
  // 文本详细程度
  textVerbosity: z.enum(["low", "medium", "high"]).optional(),
  
  // 工具权限
  tools: z.record(z.string(), z.boolean()).optional(),
  
  // 追加到提示词
  prompt_append: z.string().optional(),
  
  // 最大提示词令牌数
  max_prompt_tokens: z.number().int().positive().optional(),
  
  // 标记为不稳定 Agent
  is_unstable_agent: z.boolean().optional(),
  
  // 禁用此分类
  disable: z.boolean().optional(),
})
```

---

## 默认 Category 配置

**源码位置**: `src/tools/delegate-task/constants.ts`

```typescript
export const DEFAULT_CATEGORIES: Record<string, CategoryConfig> = {
  "visual-engineering": { 
    model: "google/gemini-3.1-pro", 
    variant: "high" 
  },
  ultrabrain: { 
    model: "openai/gpt-5.3-codex", 
    variant: "xhigh" 
  },
  deep: { 
    model: "openai/gpt-5.3-codex", 
    variant: "medium" 
  },
  artistry: { 
    model: "google/gemini-3.1-pro", 
    variant: "high" 
  },
  quick: { 
    model: "anthropic/claude-haiku-4-5" 
  },
  "unspecified-low": { 
    model: "anthropic/claude-sonnet-4-6" 
  },
  "unspecified-high": { 
    model: "anthropic/claude-opus-4-6", 
    variant: "max" 
  },
  writing: { 
    model: "kimi-for-coding/k2p5" 
  },
}
```

---

## Category 选择算法

```
用户任务
    ↓
Sisyphus 分析意图
    ↓
匹配关键词
    ↓
选择 Category
    ↓
查询 DEFAULT_CATEGORIES
    ↓
应用用户配置覆盖
    ↓
确定最终模型 + 配置
    ↓
分配给对应 Agent
```

### 关键词匹配规则

| Category | 关键词 |
|----------|--------|
| visual-engineering | ui, 界面, 前端, 样式, 动画 |
| ultrabrain | 架构, 复杂, 算法, 核心 |
| deep | 修复, bug, 重构, 实现功能 |
| quick | 简单, 快速, 小修改 |
| writing | 文档, 写, 描述 |

---

## 配置示例

### 修改默认模型

```yaml
categories:
  deep:
    model: "anthropic/claude-opus-4-6"
    variant: "high"
  
  quick:
    model: "anthropic/claude-sonnet-4-6"
```

### 自定义 Category

```yaml
categories:
  security:
    description: "安全相关任务"
    model: "anthropic/claude-opus-4-6"
    tools:
      grep: true
      Grep: true
    prompt_append: |
      你是安全专家，优先考虑安全问题。
```

### 禁用 Category

```yaml
categories:
  quick:
    disable: true
```

---

## Category 与 Skills 组合

| Category | 推荐 Skills | 说明 |
|----------|-------------|------|
| deep | test-driven-development, systematic-debugging | Bug修复、功能实现 |
| ultrabrain | writing-plans, requesting-code-review | 复杂架构 |
| visual-engineering | frontend-design-patterns | UI开发 |
| writing | writing-plans | 文档撰写 |
| quick | - | 不需要额外技能 |
