# Hooks 系统详解

Oh My OpenCode 提供了 63 个 Hooks，注入到 OpenCode 的生命周期中，实现丰富的扩展功能。

## Hooks 架构

### 生命周期位置

```
┌─────────────────────────────────────────────────────┐
│                    Session Start                    │
├─────────────────────────────────────────────────────┤
│  session-start hooks                                │
├─────────────────────────────────────────────────────┤
│                  Message Processing                 │
├─────────────────────────────────────────────────────┤
│  • keyword-detector    - 关键词检测                 │
│  • rules-injector     - 规则注入                    │
│  • category-skill-reminder - 分类提醒               │
├─────────────────────────────────────────────────────┤
│                   Tool Execution                    │
├─────────────────────────────────────────────────────┤
│  • tool-execute-before  - 执行前                   │
│  • tool-execute-after   - 执行后                   │
│  • edit-error-recovery  - 错误恢复                 │
├─────────────────────────────────────────────────────┤
│                   Agent Delegation                  │
├─────────────────────────────────────────────────────┤
│  • delegate-task-retry     - 重试                  │
│  • agent-usage-reminder    - 使用提醒              │
├─────────────────────────────────────────────────────┤
│                   Context Management                │
├─────────────────────────────────────────────────────┤
│  • compaction-context-injector  - 压缩上下文       │
│  • context-window-monitor      - 窗口监控          │
├─────────────────────────────────────────────────────┤
│                    Session End                      │
└─────────────────────────────────────────────────────┘
```

## 核心 Hooks

### ralph-loop hooks

**目录**: `src/hooks/ralph-loop/`

负责自循环机制：
- 检测循环状态
- 注入继续提示
- 验证完成条件
- 管理循环生命周期

### claude-code-hooks

**目录**: `src/hooks/claude-code-hooks/`

兼容 Claude Code 的 Hooks：
- 会话状态管理
- 消息处理
- 工具增强

### context-window-monitor

**功能**: 监控上下文窗口使用情况

**触发条件**:
- 上下文超过阈值
- 即将达到限制

**动作**:
- 触发压缩
- 清理不必要内容
- 保留关键上下文

### anthropic-context-window-limit-recovery

**功能**: Anthropic 模型上下文恢复

**处理**:
- 识别上下文超限
- 提取关键信息
- 重新组织上下文

### runtime-fallback

**功能**: 运行时模型回退

**配置**:
```yaml
runtime_fallback:
  enabled: true
  retry_on_errors: [400, 429]
  timeout_seconds: 30
```

### comment-checker

**功能**: 注释质量检查

**规则**:
- 禁止 AI 风格注释
- 要求人类可读
- 检查注释必要性

### hashline-edit

**功能**: 哈希行编辑

**特性**:
- 内容哈希验证
- 防止过期行错误
- 精准编辑定位

### todo-continuation-enforcer

**功能**: Todo 强制执行

**确保**:
- 多步骤任务使用 Todo
- 标记进度
- 完成验证

### session-recovery

**功能**: 会话恢复

**保存**:
- 待办事项
- 执行上下文
- 关键状态

### model-fallback

**功能**: 模型错误回退

**触发**:
- API 错误
- 配额限制
- 超时

**动作**:
- 切换到备用模型
- 重试请求

## Hook 配置

### 禁用 Hook

```yaml
disabled_hooks:
  - "comment-checker"
  - "auto-update-checker"
```

### Hook 优先级

Hooks 按顺序执行，可以通过配置调整。

### 自定义 Hook

创建新的 Hook 目录：
```
src/hooks/my-custom-hook/
├── hook.ts
└── README.md
```

## Hook 开发

### 基本结构

```typescript
export const myHook = {
  name: "my-hook",
  trigger: "message",  // trigger type
  
  async handle(ctx) {
    // 处理逻辑
    return modifiedContext;
  }
}
```

### 触发类型

- `session-start`: 会话开始
- `message`: 消息处理
- `tool-before`: 工具执行前
- `tool-after`: 工具执行后
- `agent-before`: Agent 调用前
- `agent-after`: Agent 调用后
- `compaction`: 上下文压缩

## 关键 Hooks 详解

### keyword-detector

检测关键词触发特定行为：
- `ultrawork` → 启动团队模式
- `ulw-loop` → 启动循环
- 特定词汇 → 触发对应功能

### rules-injector

注入项目规则：
- .claude/rules 内容
- 项目规范
- 代码风格

### category-skill-reminder

在任务分配时提醒：
- 可用的 Category
- 可用的 Skills
- 推荐组合

### interactive-bash-session

管理交互式终端：
- Tmux 集成
- REPL 支持
- 调试会话

### preemption-compaction

主动压缩上下文：
- 定期检查
- 智能保留
- 空间优化

## Hooks 与 Agent 通信

Hooks 可以修改 Agent 的输入输出：

```typescript
// 注入额外上下文
ctx.prompt += "\n\n[Additional Context]";

// 修改工具参数
tool.params = { ...tool.params, enhanced: true };

// 拦截输出
return filteredOutput;
```

## 性能考虑

### 异步 Hooks

大部分 Hook 异步执行，不阻塞主流程。

### 缓存

部分 Hook 结果会被缓存：
- 规则注入结果
- 项目结构分析

### 并行化

独立的 Hook 可以并行执行。

## 调试 Hooks

### 查看 Hook 状态

```bash
opencode debug hooks
```

### 日志

Hooks 会在运行时输出日志：
```
[hook:keyword-detector] Detected: ultrawork
[hook:ralph-loop] Starting loop iteration 3
```
