# Oh My OpenCode 项目文档

> 源码级别分析，基于 src/config/schema/ 和 src/ 目录下的实现代码

## 项目概述

Oh My OpenCode (简称 OmO) 是一个开源的 OpenCode 插件，专注于 AI 驱动的开发工作流自动化。它的核心设计理念是让 AI 不再是单一的工具，而是像一个完整的开发团队一样工作——有指挥官、有执行者、有规划师。

### 核心理念

```
用户输入任务 → AI 团队协作 → 完成交付
```

这个简单的公式背后是一个复杂的多模型编排系统、专业化 Agent 分工和自动化工作流。

---

## 项目结构

```
oh-my-opencode/
├── src/
│   ├── config/schema/           # 配置定义（Zod schemas）
│   │   ├── oh-my-opencode-config.ts    # 根配置
│   │   ├── categories.ts               # 任务分类
│   │   ├── agent-overrides.ts          # Agent 配置
│   │   ├── ralph-loop.ts               # 自循环配置
│   │   ├── skills.ts                   # 技能配置
│   │   └── ...
│   ├── agents/                  # Agent 实现
│   │   ├── sisyphus.ts         # 主协调器
│   │   ├── hephaestus.ts       # 深度工作者
│   │   ├── prometheus/         # 规划师
│   │   └── dynamic-agent-prompt-builder.ts  # 提示词构建
│   ├── tools/                  # 工具实现
│   │   ├── delegate-task/      # 任务委托
│   │   ├── background-task/    # 后台任务
│   │   ├── skill/              # 技能工具
│   │   └── ...
│   ├── hooks/                  # Hooks 实现 (63个)
│   │   ├── keyword-detector/
│   │   ├── ralph-loop/
│   │   └── ...
│   └── index.ts               # 插件入口
├── package.json
└── README.md
```

---

## 核心概念

### 1. Category（任务分类）

Category 是 Oh My OpenCode 最核心的概念之一。它决定了**用什么模型**来处理**什么类型的任务**。

**源码位置**: `src/config/schema/categories.ts`

```typescript
export const BuiltinCategoryNameSchema = z.enum([
  "visual-engineering",  // 前端/UI
  "ultrabrain",          // 复杂逻辑
  "deep",                // 自主问题解决
  "artistry",            // 创意任务
  "quick",               // 简单任务
  "unspecified-low",     // 中等任务
  "unspecified-high",    // 高难度任务
  "writing",             // 文档写作
])
```

### 2. Agent（智能体）

每个 Agent 都有明确的职责分工：

| Agent | 职责 | 源码位置 |
|-------|------|----------|
| Sisyphus | 主协调器，任务分配 | `src/agents/sisyphus.ts` |
| Hephaestus | 深度执行者 | `src/agents/hephaestus.ts` |
| Prometheus | 战略规划师 | `src/agents/prometheus/` |
| Oracle | 技术顾问 | `src/agents/oracle.ts` |
| Librarian | 文档检索 | `src/agents/librarian.ts` |
| Explore | 代码探索 | `src/agents/explore.ts` |
| Atlas | 任务执行 | `src/agents/atlas/` |

### 3. Skill（技能）

Skill 为 Agent 提供专业领域的知识注入。

**源码位置**: `src/config/schema/skills.ts`

```typescript
export const BuiltinSkillNameSchema = z.enum([
  "brainstorming",
  "writing-plans",
  "executing-plans",
  "subagent-driven-development",
  "test-driven-development",
  "systematic-debugging",
  "requesting-code-review",
])
```

### 4. Hook（钩子）

Hook 注入到 OpenCode 的生命周期中，实现扩展功能。

**源码位置**: `src/hooks/`

当前实现了 **63 个 Hooks**，分为以下类别：
- 任务执行类 (ralph-loop, delegate-task-retry)
- 上下文管理类 (context-window-monitor, compaction-context-injector)
- 模型控制类 (model-fallback, runtime-fallback)
- 代码质量类 (comment-checker, hashline-edit)
- 会话管理类 (session-recovery, todo-continuation-enforcer)

---

## 安装配置

### 方式一：让 AI 帮你安装

告诉 AI：
```
Install and configure oh-my-opencode by following the instructions here:
https://raw.githubusercontent.com/code-yeongyu/oh-my-opencode/refs/heads/dev/docs/guide/installation.md
```

### 方式二：手动安装

```bash
# 1. 克隆仓库
git clone https://github.com/code-yeongyu/oh-my-opencode.git

# 2. 进入目录
cd oh-my-opencode

# 3. 安装依赖
npm install

# 4. 链接到 OpenCode
npm run link
```

### 方式三：直接复制插件

```bash
# 复制到 OpenCode 插件目录
cp -r oh-my-opencode ~/.opencode/plugins/
```

---

## 快速开始

### 基础用法

安装完成后，只需输入：

```bash
ultrawork 帮我构建一个用户认证系统
```

Sisyphus 会自动：
1. 分析任务意图
2. 制定执行计划
3. 分配给合适的 Agent
4. 协调执行直到完成

### 自循环模式

```bash
ralph-loop 修复项目中所有 ESLint 警告 --max-iterations=50
```

持续执行直到任务完成或达到最大迭代次数。

---

## 配置层次

Oh My OpenCode 的配置分为多个层次：

### 1. 默认值

定义在 `src/tools/delegate-task/constants.ts`：

```typescript
export const DEFAULT_CATEGORIES: Record<string, CategoryConfig> = {
  "visual-engineering": { model: "google/gemini-3.1-pro", variant: "high" },
  ultrabrain: { model: "openai/gpt-5.3-codex", variant: "xhigh" },
  deep: { model: "openai/gpt-5.3-codex", variant: "medium" },
  artistry: { model: "google/gemini-3.1-pro", variant: "high" },
  quick: { model: "anthropic/claude-haiku-4-5" },
  "unspecified-low": { model: "anthropic/claude-sonnet-4-6" },
  "unspecified-high": { model: "anthropic/claude-opus-4-6", variant: "max" },
  writing: { model: "kimi-for-coding/k2p5" },
}
```

### 2. 用户配置

配置文件位置：
- 项目级: `./.opencode/config.yaml`
- 用户级: `~/.opencode/config.yaml`

配置优先级：项目级 > 用户级

---

## 工作流程

### 任务处理流程

```
用户输入
    ↓
keyword-detector Hook 检测关键词
    ↓
Sisyphus 分析任务意图
    ↓
选择 Category（任务分类）
    ↓
选择 Agent（执行者）
    ↓
注入 Skills（专业技能）
    ↓
执行任务
    ↓
返回结果
```

### 模型选择流程

```
任务类型
    ↓
Category 匹配
    ↓
查询 DEFAULT_CATEGORIES
    ↓
应用用户覆盖配置
    ↓
选择模型 + variant
```

---

## 兼容性

Oh My OpenCode 完全兼容 Claude Code 的：

- ✅ Hooks - 生命周期钩子
- ✅ Skills - 技能系统
- ✅ MCPs - 模型上下文协议
- ✅ Plugins - 插件系统
- ✅ 配置格式 - YAML 配置文件

你的现有配置可以直接迁移使用。

---

## 常见问题

### Q: ultrawork 和 ralph-loop 有什么区别？

A: `ultrawork` 启动一次完整的 AI 团队协作；`ralph-loop` 持续循环执行直到任务完成。

### Q: 如何禁用某个 Agent？

A: 在配置文件中：

```yaml
agents:
  prometheus:
    disable: true
```

### Q: 如何自定义 Category？

A: 在配置文件中：

```yaml
categories:
  security:
    model: "anthropic/claude-opus-4-6"
    description: "安全相关任务"
```

---

## 相关链接

- GitHub: https://github.com/code-yeongyu/oh-my-opencode
- 文档: https://github.com/code-yeongyu/oh-my-opencode/tree/dev/docs
