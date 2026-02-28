# Oh My OpenCode 项目文档

## 项目概述

Oh My OpenCode (OmO) 是一个开源的 OpenCode 插件，旨在将 AI 驱动的开发工作流提升到全新水平。它通过多模型编排、专业化 Agent 系统和自动化工具链，让 AI 能够像一支完整的开发团队一样工作。

### 核心理念

- **多模型编排**: 不依赖单一 AI 模型，而是根据任务类型智能选择最合适的模型
- **专业化 Agent**: 每个 Agent 都有明确的职责，形成完整的开发团队
- **自动化优先**: 减少人工干预，让 AI 自动完成复杂任务
- **开源精神**: 不被任何单一 AI 提供商锁定，支持 Claude、Kimi、GLM、GPT 等多种模型

## 主要特性

### 🤖 Discipline Agents

| Agent | 职责 | 特点 |
|-------|------|------|
| **Sisyphus** | 主协调器 | 指挥团队，负责任务分配和流程控制 |
| **Hephaestus** | 深度工作者 | 自主探索和执行，端到端完成任务 |
| **Prometheus** | 战略规划师 | 面试式提问，生成详细实施计划 |
| **Oracle** | 决策顾问 | 提供技术建议和方案评估 |
| **Librarian** | 文档检索 | 搜索项目文档和外部资源 |
| **Explore** | 代码探索 | 分析代码库结构和依赖关系 |

### ⚡ 核心命令

- **`ultrawork`** / **`ulw`**: 一键启动完整的 AI 开发团队
- **`ralph-loop`** / **`ulw-loop`**: 自循环模式，持续工作直到任务完成
- **`/refactor`**: 智能重构命令
- **`/init-deep`**: 自动生成项目知识库

### 🔧 工具集成

- **LSP**: 代码补全、跳转、重构
- **AST-Grep**: 精准代码修改
- **Tmux**: 交互式终端支持
- **MCP**: Exa 搜索、Context7 文档、Grep.app

## 安装

### 最简方式

让 AI Agent 帮你安装：

```
Install and configure oh-my-opencode by following the instructions here:
https://raw.githubusercontent.com/code-yeongyu/oh-my-opencode/refs/heads/dev/docs/guide/installation.md
```

### 手动安装

1. 克隆仓库
2. 运行安装脚本
3. 配置 API 密钥

## 快速开始

安装完成后，只需输入：

```
ultrawork 帮我构建一个用户认证系统
```

Sisyphus 会自动：
1. 分析任务意图
2. 制定执行计划
3. 分配给合适的 Agent
4. 监督执行直到完成

## 工作原理

### 任务流程

```
用户输入 → Sisyphus 分析 → 选择 Category → 分配 Agent → 执行 → 反馈
```

### 模型选择

根据任务类型自动选择最佳模型：

| Category | 用途 | 默认模型 |
|----------|------|----------|
| quick | 简单任务 | claude-haiku |
| deep | 自主问题解决 | gpt-5.3-codex |
| ultrabrain | 复杂逻辑 | gpt-5.3-codex |
| visual-engineering | 前端/UI | gemini-3.1-pro |
| writing | 文档写作 | kimik2.5 |

## 兼容性

完全兼容 Claude Code 的：
- Hooks
- Skills
- MCPs
- Plugins
- 命令

你的现有配置可以直接迁移使用。
