# Ralph Loop 自循环机制

> 源码级别分析，基于 src/features/builtin-commands/ 和 src/hooks/ralph-loop/

## 什么是 Ralph Loop？

Ralph Loop 是 Oh My OpenCode 的核心自动化机制之一。它让 AI 能够**持续工作直到任务完成**，无需用户多次干预。

### 核心概念

```
用户输入任务
    ↓
Ralph Loop 启动
    ↓
执行任务
    ↓
检查完成条件 (<promise>DONE</promise>)
    ↓
未完成 → 继续循环
    ↓
完成 → 输出结果
```

---

## 工作原理

### 1. 触发条件

Ralph Loop 通过以下方式触发：

| 触发词 | 说明 |
|--------|------|
| `ultrawork` | 启动完整的 AI 开发团队 |
| `ulw` | ultrawork 的简写 |
| `ralph-loop` | 启动自循环 |
| `ulw-loop` | ralph-loop 的简写 |

### 2. 完成条件

Agent 需要在输出中包含完成标记：

```html
<promise>DONE</promise>
```

只有当检测到这个标记时，循环才会停止。

### 3. 循环控制

```typescript
// 伪代码: 来自源码
const MAX_ITERATIONS = 100;  // 默认最大迭代次数
const COMPLETION_PROMISE = "DONE";  // 默认完成标记

async function ralphLoop(task: string, options: LoopOptions) {
  let iterations = 0;
  
  while (iterations < options.maxIterations) {
    // 执行任务
    const result = await executeTask(task);
    
    // 检查完成条件
    if (containsPromise(result, options.completionPromise)) {
      return result;
    }
    
    iterations++;
  }
  
  throw new Error("Max iterations reached");
}
```

---

## 配置参数

**源码位置**: `src/config/schema/ralph-loop.ts`

```typescript
export const RalphLoopConfigSchema = z.object({
  enabled: z.boolean().optional(),
  max_iterations: z.number().optional(),
  completion_promise: z.string().optional(),
})
```

### 配置示例

```yaml
ralph_loop:
  enabled: true
  max_iterations: 100  # 最大迭代次数
  completion_promise: "DONE"  # 完成标记
```

### 自定义完成标记

```yaml
ralph_loop:
  completion_promise: "AUTH_SYSTEM_COMPLETE"
```

使用时：

```
ralph-loop 构建认证系统 --completion-promise=AUTH_SYSTEM_COMPLETE
```

---

## Ralph Loop 的内部实现

### 1. 命令模板

**源码位置**: `src/features/builtin-commands/templates/ralph-loop.ts`

```typescript
export const RALPH_LOOP_TEMPLATE = `
You are now in RALPH LOOP mode.

## 任务
{{task}}

## 循环配置
- Max iterations: {{maxIterations}}
- Completion promise: {{completionPromise}}

## 工作流程
1. 执行任务的一部分
2. 检查是否完成
3. 如果没有完成，输出进度并继续
4. 如果完成，输出 <promise>{{completionPromise}}</promise>

## 重要规则
- 每次迭代都要有实质性进展
- 不要重复已经做过的工作
- 保持上下文连贯性

开始执行任务：
`;
```

### 2. Hook 注入

**源码位置**: `src/hooks/ralph-loop/`

Ralph Loop 通过多个 Hook 实现：

| Hook | 功能 |
|------|------|
| `ralph-loop-state` | 管理循环状态 |
| `ralph-loop-detector` | 检测循环触发词 |
| `ralph-loop-continuation` | 注入继续提示 |
| `ralph-loop-promise-checker` | 检查完成条件 |

---

## 使用场景

### 场景 1: 大型重构

```bash
ralph-loop 重构整个后端代码，使用 DDD 架构 --max-iterations=200
```

### 场景 2: 批量修改

```bash
ralph-loop 修复项目中所有 ESLint 警告 --max-iterations=50
```

### 场景 3: 完整功能开发

```bash
ultrawork 构建一个电商系统，包含用户、商品、订单模块
```

---

## 与 Task 系统集成

### 新任务系统 (TaskCreate/TaskUpdate)

```yaml
# 启用新任务系统
experimental:
  new_task_system_enabled: true
```

在 Ralph Loop 中：

```
ralph-loop 实现用户管理模块

迭代 1:
- TaskCreate: 创建用户 (in_progress)
- 实现基本 CRUD
- TaskUpdate: 完成

迭代 2:
- TaskCreate: 用户认证 (in_progress)
- 实现 JWT
- TaskUpdate: 完成

<promise>DONE</promise>
```

### 旧任务系统 (TodoWrite/TodoUpdate)

```yaml
# 使用旧任务系统（默认）
experimental:
  new_task_system_enabled: false
```

---

## 策略选项

### reset 策略

每次迭代重新开始：

```bash
ralph-loop 任务 --strategy=reset
```

### continue 策略

继续上次迭代：

```bash
ralph-loop 任务 --strategy=continue
```

---

## 监控和调试

### 查看循环状态

```
/status ralph-loop
```

### 停止循环

```
/stop-continuation
```

这将：
1. 停止当前循环
2. 保存进度
3. 允许会话正常结束

---

## 最佳实践

1. **设置合理的 max-iterations**
   - 小任务: 10-20
   - 中等任务: 50-100
   - 大任务: 100-200

2. **使用有意义的完成标记**
   - 而不是默认的 "DONE"
   - 例如: "AUTH_COMPLETE", "REFACTOR_DONE"

3. **保持每次迭代有进展**
   - 不要重复工作
   - 记录进度

4. **适时干预**
   - 使用 /stop-continuation 停止
   - 或直接发送新任务覆盖
