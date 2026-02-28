# Hooks 系统详解

> 源码级别分析，基于 src/hooks/ 目录

## 什么是 Hooks？

Hook 是 Oh My OpenCode 的扩展机制，允许在 OpenCode 生命周期的特定时刻注入自定义逻辑。

```
OpenCode 生命周期
    ↓
┌─────────────────────────────────────┐
│  Session Start                      │
│  ├─ session-start hooks             │
├─────────────────────────────────────┤
│  Message Processing                 │
│  ├─ keyword-detector               │
│  ├─ rules-injector                 │
│  ├─ category-skill-reminder        │
├─────────────────────────────────────┤
│  Tool Execution                     │
│  ├─ tool-execute-before            │
│  ├─ tool-execute-after             │
│  ├─ edit-error-recovery            │
├─────────────────────────────────────┤
│  Agent Delegation                   │
│  ├─ delegate-task-retry            │
│  ├─ agent-usage-reminder           │
├─────────────────────────────────────┤
│  Context Management                 │
│  ├─ context-window-monitor         │
│  ├─ compaction-context-injector    │
├─────────────────────────────────────┤
│  Session End                        │
└─────────────────────────────────────┘
```

---

## Hook 分类

### 1. 任务执行类

| Hook | 源码位置 | 功能 |
|------|----------|------|
| `ralph-loop` | `src/hooks/ralph-loop/` | 自循环机制 |
| `delegate-task-retry` | `src/hooks/delegate-task-retry/` | 任务重试 |
| `agent-usage-reminder` | `src/hooks/agent-usage-reminder/` | Agent 使用提醒 |

### 2. 上下文管理类

| Hook | 源码位置 | 功能 |
|------|----------|------|
| `context-window-monitor` | `src/hooks/context-window-monitor.ts` | 监控上下文使用 |
| `compaction-context-injector` | `src/hooks/compaction-context-injector/` | 压缩上下文注入 |
| `preemptive-compaction` | `src/hooks/preemptive-compaction/` | 主动压缩 |

### 3. 模型控制类

| Hook | 源码位置 | 功能 |
|------|----------|------|
| `model-fallback` | `src/hooks/model-fallback/` | 模型错误回退 |
| `runtime-fallback` | `src/hooks/runtime-fallback/` | 运行时回退 |
| `anthropic-context-window-limit-recovery` | `src/hooks/anthropic-context-window-limit-recovery/` | Anthropic 上下文恢复 |

### 4. 代码质量类

| Hook | 源码位置 | 功能 |
|------|----------|------|
| `comment-checker` | `src/hooks/comment-checker/` | 注释质量检查 |
| `hashline-edit` | `src/hooks/hashline-edit/` | 哈希行编辑 |
| `edit-error-recovery` | `src/hooks/edit-error-recovery/` | 编辑错误恢复 |

### 5. 会话管理类

| Hook | 源码位置 | 功能 |
|------|----------|------|
| `session-recovery` | `src/hooks/session-recovery/` | 会话恢复 |
| `session-notification` | `src/hooks/session-notification/` | 会话通知 |
| `todo-continuation-enforcer` | `src/hooks/todo-continuation-enforcer/` | Todo 强制执行 |

---

## 关键 Hook 详解

### keyword-detector

**功能**: 检测用户输入中的关键词，触发特定行为

**源码位置**: `src/hooks/keyword-detector/`

**触发词**:

| 关键词 | 行为 |
|--------|------|
| `ultrawork` | 启动完整 AI 团队 |
| `ulw` | ultrawork 简写 |
| `ralph-loop` | 启动自循环 |
| `/refactor` | 智能重构 |
| `/init-deep` | 生成知识库 |

**配置**:

```yaml
# 禁用关键词检测
disabled_hooks:
  - "keyword-detector"
```

---

### context-window-monitor

**功能**: 监控上下文窗口使用情况，在接近限制时触发压缩

**源码位置**: `src/hooks/context-window-monitor.ts`

**触发条件**:
- 上下文使用 > 80%
- 上下文使用 > 90%（警告）

**动作**:
- 触发压缩
- 通知用户
- 清理不必要内容

**配置**:

```yaml
# 在配置文件中（如果支持）
experimental:
  context_window_threshold: 0.8
```

---

### model-fallback

**功能**: 当模型调用失败时，自动切换到备用模型

**源码位置**: `src/hooks/model-fallback/`

**触发条件**:
- API 错误 (400, 429, 500 等)
- 超时
- 配额限制

**配置**:

```yaml
runtime_fallback:
  enabled: true
  retry_on_errors: [400, 429, 500, 502, 503]
  timeout_seconds: 30
```

---

### comment-checker

**功能**: 检查代码注释质量，防止 AI 风格注释

**规则**:
- 禁止 AI 常用短语
- 要求人类可读
- 检查注释必要性

**AI 风格短语列表**:
```
- "delve"
- "certainly"
- "I'd be happy to"
- "please don't hesitate"
- "leverage"
- "utilize"
- "moving forward"
- "circle back"
- "robust"
- "streamline"
```

**配置**:

```yaml
comment_checker:
  enabled: true
  # 可配置规则
```

---

### todo-continuation-enforcer

**功能**: 强制多步骤任务使用 Todo/Task 追踪

**源码位置**: `src/hooks/todo-continuation-enforcer/`

**工作流程**:

```
检测到多步骤任务
    ↓
检查是否有 Todo/Task
    ↓
无 → 提示创建
    ↓
有 → 追踪进度
    ↓
完成后验证
```

---

### hashline-edit

**功能**: 通过哈希验证行号，防止编辑过期代码

**源码位置**: `src/hooks/hashline-edit/`

**工作原理**:

```
1. 读取文件时记录内容的哈希
2. 编辑时验证哈希是否匹配
3. 不匹配 → 报错并提示重新读取
4. 匹配 → 执行编辑
```

---

### ralph-loop

**功能**: 实现自循环机制

**源码位置**: `src/hooks/ralph-loop/`

**组件**:
- `ralph-loop-state.ts` - 状态管理
- `ralph-loop-detector.ts` - 检测触发
- `ralph-loop-continuation.ts` - 继续提示
- `ralph-loop-promise-checker.ts` - 完成检查

---

## Hook 配置

### 禁用 Hook

```yaml
disabled_hooks:
  - "auto-update-checker"
  - "comment-checker"
```

### Hook 优先级

Hooks 按顺序执行，配置中越靠前的越先执行。

### 自定义 Hook

创建新的 Hook：

```typescript
// src/hooks/my-custom-hook/index.ts
export const myCustomHook = {
  name: "my-custom-hook",
  trigger: "message",
  
  async handle(context: HookContext) {
    // 处理逻辑
    return context;
  }
}
```

---

## Hook 开发

### 基本结构

```typescript
import type { Hook } from "../../types";

export const myHook: Hook = {
  name: "my-hook",
  trigger: "message",  // 触发时机
  
  async handle(context: HookContext) {
    // 1. 检查条件
    if (!shouldRun(context)) {
      return context;
    }
    
    // 2. 处理
    const result = await process(context);
    
    // 3. 返回修改后的上下文
    return result;
  }
};
```

### 触发类型

| 类型 | 说明 |
|------|------|
| `session-start` | 会话开始 |
| `message` | 消息处理 |
| `tool-before` | 工具执行前 |
| `tool-after` | 工具执行后 |
| `agent-before` | Agent 调用前 |
| `agent-after` | Agent 调用后 |
| `compaction` | 上下文压缩 |

---

## 调试 Hooks

### 查看 Hook 状态

```bash
opencode debug hooks
```

### 查看 Hook 日志

Hooks 运行时会输出日志：

```
[hook:keyword-detector] Detected: ultrawork
[hook:ralph-loop] Starting loop iteration 3
[hook:context-window] Usage: 85%
```

---

## 性能考虑

### 异步执行

大部分 Hook 异步执行，不阻塞主流程。

### 缓存

部分 Hook 结果会被缓存：
- 规则注入结果
- 项目结构分析

### 并行化

独立的 Hook 可以并行执行。

---

## 当前实现的 Hooks (63个)

```
AGENTS.md
agent-usage-reminder
anthropic-context-window-limit-recovery
anthropic-effort
atlas
auto-slash-command
auto-update-checker
background-notification
category-skill-reminder
claude-code-hooks
comment-checker
compaction-context-injector
compaction-todo-preserver
context-window-monitor
delegate-task-retry
directory-agents-injector
directory-readme-injector
edit-error-recovery
empty-task-response-detector
hashline-edit-diff-enhancer
hashline-read-enhancer
index.ts
interactive-bash-session
json-error-recovery
keyword-detector
model-fallback
no-hephaestus-non-gpt
no-sisyphus-gpt
non-interactive-env
```
