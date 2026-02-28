# Agent 系统详解

Oh My OpenCode 的核心是一支专业化的 AI 开发团队。每个 Agent 都有明确的角色和职责，通过协作完成复杂任务。

## Agent 架构

```
        ┌─────────────┐
        │  Sisyphus  │ ← 主协调器
        └──────┬──────┘
               │
    ┌──────────┼──────────┐
    ▼          ▼          ▼
┌───────┐ ┌───────┐ ┌────────┐
│Hephae-│ │Prometheus│ │Oracle  │
│stus   │ │        │ │        │
└───┬───┘ └───┬───┘ └───┬────┘
    │         │         │
    ▼         ▼         ▼
┌───────┐ ┌───────┐ ┌────────┐
│Explore│ │Librarian│ │Atlas   │
└───────┘ └───────┘ └────────┘
```

## 核心 Agent

### Sisyphus（主协调器）

**文件**: `src/agents/sisyphus.ts`

Sisyphus 是整个系统的指挥官，负责：
- 理解用户意图
- 制定任务计划
- 分配任务给专业 Agent
- 协调工作流程
- 监督执行进度

**特点**:
- 支持多模型（Claude、Kimi、GLM）
- 智能任务分解
- 强制 Todo 追踪
- 自循环执行直到完成

**触发方式**:
- 输入 `ultrawork` 或 `ulw`
- 直接指定任务

### Hephaestus（深度工作者）

**文件**: `src/agents/hephaestus.ts`

Hephaestus 是自主的问题解决者，特点：
- 给目标，不给步骤
- 自行探索代码库
- 自主研究和执行
- 无需频繁确认

**适用场景**:
- 复杂的功能实现
- 需要深入理解代码库的任务
- 端到端的项目开发

**配置**:
```yaml
agents:
  hephaestus:
    model: "openai/gpt-5.3-codex"
    allow_non_gpt_model: false  # 强制使用 GPT
```

### Prometheus（战略规划师）

**文件**: `src/agents/prometheus/`

Prometheus 采用面试式方法：
1. **提问**: 了解真实需求
2. **澄清**: 消除模糊点
3. **规划**: 生成详细实施计划

**输出格式**:
- 任务依赖图
- 并行执行计划
- Category + Skills 推荐
- 验收标准

**适用场景**:
- 复杂项目启动
- 需要多方协调的任务
- 不确定需求的任务

### Oracle（决策顾问）

**文件**: `src/agents/oracle.ts`

Oracle 提供：
- 技术方案建议
- 方案对比分析
- 风险评估
- 最佳实践推荐

### Librarian（文档检索）

**文件**: `src/agents/librarian.ts`

Librarian 专注于：
- 项目内部文档搜索
- 外部文档检索
- 代码注释理解
- README 分析

### Explore（代码探索）

**文件**: `src/agents/explore.ts`

Explore 的职责：
- 分析代码结构
- 追踪依赖关系
- 理解架构模式
- 识别关键组件

### Atlas（任务执行器）

**文件**: `src/agents/atlas/`

Atlas 负责：
- 执行 Prometheus 的计划
- 管理任务状态
- 协调子任务
- 报告进度

## Agent 协作机制

### 任务分配

当 Sisyphus 收到任务时：

1. **分析**: 理解任务意图
2. **分类**: 归类到合适的 Category
3. **选择**: 挑选最佳 Agent
4. **分配**: 分发任务和上下文

### Category 到 Agent 的映射

| Category | Agent | 模型 |
|----------|-------|------|
| deep | Hephaestus | GPT-5.3 Codex |
| ultrabrain | Hephaestus | GPT-5.3 Codex |
| visual-engineering | Hephaestus | Gemini Pro |
| quick | Sisyphus Junior | Haiku |
| unspecified-high | Sisyphus | Opus |

### 子 Agent 通信

Agent 之间通过结构化消息通信：

```typescript
{
  type: "task",
  category: "deep",
  prompt: "实现用户认证模块",
  context: {...},
  skills: ["test-driven-development"]
}
```

## 自定义 Agent

### 修改 Agent 配置

```yaml
agents:
  sisyphus:
    model: "anthropic/claude-opus-4-6"
    temperature: 0.7
    prompt_append: |
      额外指令...
  
  hephaestus:
    model: "openai/gpt-5.3-codex"
    variant: "xhigh"
    ultrawork:
      model: "anthropic/claude-opus-4-6"
```

### 禁用 Agent

```yaml
disabled_agents:
  - "prometheus"
  - "oracle"
```

## Agent 提示词工程

每个 Agent 都有精心设计的系统提示词，包含：

1. **角色定义**: 明确职责
2. **工作流程**: 标准操作步骤
3. **约束条件**: 边界和限制
4. **输出格式**: 标准化响应结构
5. **示例**: 典型场景参考

提示词存储在各自的源文件中，动态构建系统会根据配置注入定制内容。
