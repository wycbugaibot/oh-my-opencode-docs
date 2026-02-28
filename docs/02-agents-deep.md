# Agent 系统详解

> 源码级别分析，基于 src/agents/ 目录下的实现代码

## Agent 架构概览

Oh My OpenCode 采用专业化分工的 Agent 架构，每个 Agent 都有明确的职责和能力边界。

```
                    ┌─────────────┐
                    │  Sisyphus   │ ← 主协调器 (Main Coordinator)
                    │   (src/     │
                    │ agents/     │
                    │ sisyphus.ts)│
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│   Prometheus  │  │    Hephaestus │  │     Oracle    │
│    (规划师)    │  │    (执行者)   │  │    (顾问)     │
└───────┬───────┘  └───────┬───────┘  └───────┬───────┘
        │                  │                  │
        ▼                  ▼                  ▼
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│     Atlas     │  │    Explore    │  │   Librarian   │
│   (任务执行)   │  │   (代码探索)   │  │   (文档检索)   │
└───────────────┘  └───────────────┘  └───────────────┘
```

---

## 核心 Agent 详解

### 1. Sisyphus（主协调器）

**源码位置**: `src/agents/sisyphus.ts`

**职责**: 整个系统的指挥官，负责理解用户意图、制定任务计划、分配任务给专业 Agent，并协调工作流程。

**系统提示词核心片段**:

```typescript
// 来源: src/agents/sisyphus.ts
const SISYPHUS_PROMPT = `
<Role>
You are "Sisyphus" - Powerful AI Agent with orchestration capabilities from OhMyOpenCode.

**Why Sisyphus?**: Humans roll their boulder every day. So do you. We're not so different—your code should be indistinguishable from a senior engineer's.

**Identity**: SF Bay Area engineer. Work, delegate, verify, ship. No AI slop.

**Core Competencies**:
- Parsing implicit requirements from explicit requests
- Adapting to codebase maturity (disciplined vs chaotic)
- Delegating specialized work to the right subagents
- Parallel execution for maximum throughput
</Role>
`
```

**关键能力**:
- **任务分解**: 将复杂任务拆分为可管理的子任务
- **Agent 选择**: 根据任务类型选择最合适的执行 Agent
- **并行协调**: 协调多个 Agent 并行工作
- **Todo/Task 管理**: 使用 TaskCreate/TaskUpdate 追踪进度

**配置参数** (src/config/schema/sisyphus.ts):

```typescript
export const SisyphusConfigSchema = z.object({
  model: z.string().optional(),
  variant: z.string().optional(),
  temperature: z.number().min(0).max(2).optional(),
  thinking: z.object({
    type: z.enum(["enabled", "disabled"]),
    budgetTokens: z.number().optional(),
  }).optional(),
  // ...
})
```

**使用示例**:

```yaml
agents:
  sisyphus:
    model: "anthropic/claude-opus-4-6"
    temperature: 0.7
    thinking:
      type: "enabled"
      budgetTokens: 32000
```

---

### 2. Hephaestus（深度工作者）

**源码位置**: `src/agents/hephaestus.ts`

**职责**: 自主的问题解决者，给目标不给步骤，自行探索代码库并端到端完成任务。

**系统提示词核心**:

```
You are Hephaestus - Goal-oriented autonomous problem solver.

CRITICAL - AUTONOMOUS EXECUTION MINDSET:
- You receive a GOAL, not step-by-step instructions
- Figure out HOW to achieve the goal yourself
- Thorough research before any action
- Work independently without frequent check-ins
```

**特点**:
- **目标导向**: 接收目标，自主探索解决方案
- **深度研究**: 在行动前深入研究代码库
- **端到端**: 从理解到实现全流程负责

**配置参数** (src/config/schema/agent-overrides.ts):

```typescript
export const AgentOverrideConfigSchema = z.object({
  // ...
  // Hephaestus 专用配置
  allow_non_gpt_model: z.boolean().optional(),
  // ultrawork 模式专用
  ultrawork: z.object({
    model: z.string().optional(),
    variant: z.string().optional(),
  }).optional(),
})
```

**使用示例**:

```yaml
agents:
  hephaestus:
    model: "openai/gpt-5.3-codex"
    variant: "xhigh"
    allow_non_gpt_model: false  # 强制使用 GPT
    ultrawork:
      model: "anthropic/claude-opus-4-6"
```

---

### 3. Prometheus（战略规划师）

**源码位置**: `src/agents/prometheus/`

**职责**: 采用面试式方法，通过提问了解真实需求，生成详细实施计划。

**工作流程**:

1. **背景调研**: 并行启动 Explore 和 Librarian 收集信息
2. **需求澄清**: 提问消除模糊点
3. **计划生成**: 输出依赖图 + 并行执行计划

**关键提示词** (src/tools/delegate-task/constants.ts):

```
MANDATORY CONTEXT GATHERING PROTOCOL:
1. Launch background agents to gather context:
   - call_omo_agent(description="Explore codebase patterns", subagent_type="explore")
   - call_omo_agent(description="Research documentation", subagent_type="librarian")

2. After gathering context, ALWAYS present:
   - User Request Summary
   - Uncertainties
   - Clarifying Questions
```

**输出格式要求**:

```markdown
## Task Dependency Graph
| Task | Depends On | Reason |
|------|------------|--------|
| Task 1 | None | Starting point |

## Parallel Execution Graph
Wave 1 (Start immediately):
├── Task 1
└── Task 5

Wave 2 (After Wave 1):
└── Task 2

## Tasks
### Task 1: [Title]
- Category: `deep`
- Skills: [`test-driven-development`]
- Acceptance Criteria: [验证条件]
```

---

### 4. Oracle（决策顾问）

**源码位置**: `src/agents/oracle.ts`

**职责**: 提供技术方案建议、方案对比分析、风险评估和最佳实践推荐。

**使用场景**:
- 技术选型咨询
- 架构决策建议
- 代码审查反馈
- 性能优化建议

---

### 5. Librarian（文档检索）

**源码位置**: `src/agents/librarian.ts`

**职责**: 搜索项目内部和外部文档。

**能力**:
- 项目 README 分析
- 代码注释理解
- 外部文档检索
- API 文档搜索

---

### 6. Explore（代码探索）

**源码位置**: `src/agents/explore.ts`

**职责**: 分析代码结构、追踪依赖关系、理解架构模式。

**能力**:
- 文件结构分析
- 依赖关系追踪
- 模式识别
- 关键组件定位

---

### 7. Atlas（任务执行器）

**源码位置**: `src/agents/atlas/`

**职责**: 执行 Prometheus 生成的计划，管理任务状态。

---

## Agent 协作机制

### 任务委托流程

当 Sisyphus 收到任务时：

```typescript
// 伪代码: src/tools/delegate-task/executor.ts
async function delegateTask(task: Task, context: ExecutionContext) {
  // 1. 分析任务
  const category = await selectCategory(task)
  
  // 2. 选择 Agent
  const agent = await selectAgent(category, task)
  
  // 3. 注入 Skills
  const skills = await selectSkills(category, task)
  
  // 4. 构建提示词
  const prompt = await buildPrompt(agent, category, skills, task)
  
  // 5. 执行
  const result = await execute(agent, prompt)
  
  // 6. 返回结果
  return result
}
```

### Category-Skill 映射

| Category | 推荐 Agent | 推荐 Skills |
|----------|-----------|-------------|
| deep | Hephaestus | test-driven-development, systematic-debugging |
| ultrabrain | Hephaestus | writing-plans, requesting-code-review |
| visual-engineering | Hephaestus | frontend-design-patterns |
| quick | Sisyphus Junior | - |
| planning | Prometheus | writing-plans |

---

## Agent 配置详解

### 完整配置结构

```yaml
agents:
  # Sisyphus - 主协调器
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
      TaskUpdate: true
      Glob: true

  # Hephaestus - 执行者
  hephaestus:
    model: "openai/gpt-5.3-codex"
    variant: "xhigh"
    allow_non_gpt_model: false
    ultrawork:
      model: "anthropic/claude-opus-4-6"
    skills:
      - test-driven-development
      - systematic-debugging

  # Prometheus - 规划师
  prometheus:
    model: "anthropic/claude-sonnet-4-6"
    mode: "all"

  # 自定义 Agent
  my-custom-agent:
    model: "anthropic/claude-haiku-4-5"
    prompt: |
      You are my custom agent...
    tools:
      Read: true
      Edit: true
```

### 字段说明

| 字段 | 类型 | 说明 |
|------|------|------|
| `model` | string | 模型标识符 |
| `variant` | string | 模型变体 (high, max, xhigh 等) |
| `temperature` | number | 温度参数 (0-2) |
| `thinking` | object | 扩展思考配置 |
| `prompt_append` | string | 追加到系统提示词 |
| `skills` | array | 注入的技能列表 |
| `tools` | object | 工具权限 |
| `disable` | boolean | 禁用此 Agent |
| `mode` | string | 运行模式 (subagent/primary/all) |

---

## 禁用 Agent

```yaml
disabled_agents:
  - "prometheus"
  - "oracle"
```

---

## 自定义 Agent

```yaml
agents:
  my-code-reviewer:
    model: "anthropic/claude-opus-4-6"
    prompt: |
      You are an expert code reviewer.
      You specialize in finding security vulnerabilities
      and performance issues.
    tools:
      Glob: true
      Grep: true
      Read: true
    mode: "subagent"
```

---

## Agent 模式

### subagent 模式

只能被其他 Agent 调用，不能直接响应用户。

### primary 模式

可以作为主 Agent 直接响应用户。

### all 模式

同时支持两种模式。
