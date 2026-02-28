# Category 与模型选择机制

Category 是 Oh My OpenCode 多模型编排的核心概念。每个 Category 代表一种任务类型，对应特定的模型配置。

## Category 概览

| Category | 用途 | 默认模型 | 特点 |
|----------|------|----------|------|
| `quick` | 简单任务 | claude-haiku-4-5 | 快速、便宜 |
| `deep` | 自主解决 | gpt-5.3-codex | 深度研究、执行 |
| `ultrabrain` | 复杂逻辑 | gpt-5.3-codex | 强推理、高质量 |
| `visual-engineering` | 前端/UI | gemini-3.1-pro | 创意、设计 |
| `artistry` | 创意任务 | gemini-3.1-pro | 艺术表达 |
| `unspecified-low` | 中等任务 | claude-sonnet-4-6 | 通用 |
| `unspecified-high` | 高难度任务 | claude-opus-4-6 | 最强能力 |
| `writing` | 文档写作 | kimik2.5 | 中文优化 |

## 各 Category 详解

### quick - 快速简单任务

**模型**: `anthropic/claude-haiku-4-5`

**适用场景**:
- 单文件修改
- 拼写错误修正
- 简单函数实现
- 配置修改

**提示词要点**:
```
THIS CATEGORY USES A LESS CAPABLE MODEL
必须提供详细步骤，不能假设模型理解意图
```

**使用示例**:
```typescript
// 分配给 quick category
category: "quick",
prompt: "修复 src/utils.ts 中的拼写错误"
```

### deep - 自主问题解决

**模型**: `openai/gpt-5.3-codex` (variant: medium)

**特点**:
- 不提供步骤，只给目标
- 自主探索代码库
- 自行研究解决方案
- 端到端执行

**提示词要点**:
```
BEFORE making ANY changes:
1. SILENTLY explore the codebase extensively
2. Read related files, trace dependencies
3. Build a complete mental model
```

**适用场景**:
- Bug 修复需要理解多文件
- 新功能实现
- 代码重构
- 复杂问题解决

### ultrabrain - 复杂逻辑

**模型**: `openai/gpt-5.3-codex` (variant: xhigh)

**特点**:
- 最强推理能力
- 架构决策
- 复杂算法实现
- 代码审查

**提示词要点**:
```
BEFORE writing ANY code, SEARCH existing codebase
Code MUST match project's existing conventions
Write READABLE code
```

**适用场景**:
- 系统架构设计
- 核心算法实现
- 性能优化
- 技术选型

### visual-engineering - 前端 UI

**模型**: `google/gemini-3.1-pro` (variant: high)

**特点**:
- 设计优先
- 创意能力
- 动画效果
- UI/UX 专业

**提示词要点**:
```
Design-first mindset:
- Bold aesthetic choices
- Unexpected layouts
- Distinctive typography
- Cohesive color palettes
```

**适用场景**:
- 新界面开发
- UI 组件创建
- 样式设计
- 动画实现

### writing - 文档写作

**模型**: `kimi-for-coding/k2p5`

**特点**:
- 中文优化
- 技术写作
- 文档清晰

**反 AI Slop 规则**:
- 避免 em dashes
- 移除 AI 常用短语
- 使用自然口语
- 变化句子长度

## 模型选择算法

### 流程图

```
用户任务
    ↓
Sisyphus 分析意图
    ↓
判断任务复杂度 (low/medium/high)
    ↓
匹配 Category
    ↓
查询 Category 配置
    ↓
选择模型 + variant
    ↓
分配给对应 Agent
```

### 动态选择因素

1. **任务复杂度**: quick → unspecified-low → unspecified-high
2. **领域匹配**: visual → visual-engineering, logic → ultrabrain
3. **模型可用性**: 优先使用配置中可用的模型
4. **成本考虑**: 简单任务用便宜模型

## 配置 Category

### 修改默认模型

```yaml
categories:
  deep:
    model: "anthropic/claude-opus-4-6"
    variant: "high"
  
  quick:
    model: "anthropic/claude-sonnet-4-6"
```

### 添加自定义 Category

```yaml
categories:
  security:
    description: "安全相关任务"
    model: "anthropic/claude-opus-4-6"
    tools:
      grep: true
      glob: false
```

### 禁用 Category

```yaml
categories:
  quick:
    disable: true
```

## Category 与 Skills

Category 决定模型，Skills 决定知识注入。

| Category | 推荐 Skills |
|----------|-------------|
| deep | test-driven-development, systematic-debugging |
| ultrabrain | writing-plans, requesting-code-review |
| visual-engineering | frontend-design |
| writing | writing-plans |

## 超参数配置

### temperature

控制随机性：

```yaml
categories:
  ultrabrain:
    temperature: 0.7  # 适度创意
  quick:
    temperature: 0.3  # 确定性
```

### thinking

扩展思考配置（仅 Anthropic）：

```yaml
categories:
  ultrabrain:
    thinking:
      type: "enabled"
      budgetTokens: 32000
```

### reasoningEffort

推理努力程度（仅 OpenAI）：

```yaml
categories:
  deep:
    reasoningEffort: "high"
```

## 最佳实践

1. **不要过度优化**: 简单任务用 quick，省成本
2. **信任系统**: Sisyphus 的分类通常是最优的
3. **适时覆盖**: 特殊需求时通过配置调整
4. **监控成本**: 注意不同模型的调用费用
