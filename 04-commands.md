# 命令系统详解

Oh My OpenCode 提供了一套强大的内置命令，让用户能够精确控制 AI 开发流程。

## 命令列表

| 命令 | 别名 | 描述 |
|------|------|------|
| `ultrawork` | `ulw` | 启动完整的 AI 开发团队 |
| `ralph-loop` | `ulw-loop` | 自循环直到任务完成 |
| `/refactor` | - | 智能重构 |
| `/init-deep` | - | 生成项目知识库 |
| `/start-work` | - | 从计划开始执行 |
| `/handoff` | - | 创建会话交接文档 |
| `/stop-continuation` | - | 停止所有延续机制 |

## 核心命令详解

### ultrawork / ulw

**功能**: 启动完整的 AI 开发团队

**语法**:
```
ultrawork <task-description> [--completion-promise=TEXT] [--max-iterations=N]
```

**参数**:
- `task-description`: 任务描述（必需）
- `--completion-promise`: 完成承诺文本（默认: "DONE"）
- `--max-iterations`: 最大迭代次数（默认: 100）

**工作流程**:
1. Sisyphus 接收任务
2. 分析意图并制定计划
3. 启动相关 Agent
4. 协调执行直到完成
5. 输出完成承诺

**示例**:
```
ultrawork 构建一个用户认证系统 --completion-promise=AUTH_DONE
```

**内部实现**:
- 触发 `RALPH_LOOP_TEMPLATE`
- 设置 Todo 追踪
- 启动自循环

### ralph-loop / ulw-loop

**功能**: 自循环模式，持续工作直到任务完成

**语法**:
```
ralph-loop <task> [--completion-promise=TEXT] [--max-iterations=N] [--strategy=reset|continue]
```

**参数**:
- `task`: 任务描述
- `--completion-promise`: 完成时输出的文本
- `--max-iterations`: 最大迭代次数
- `--strategy`: 策略
  - `reset`: 每次迭代重新开始
  - `continue`: 继续上次迭代

**工作原理**:
1. Agent 持续处理任务
2. 每次迭代后检查是否完成
3. 如果没有输出 `<promise>...</promise>`，自动继续
4. 达到最大迭代或用户取消时停止

**使用场景**:
- 大型重构项目
- 批量代码修改
- 需要多轮执行的任务

**示例**:
```
ralph-loop 修复项目中所有 ESLint 警告 --max-iterations=50
```

### /refactor

**功能**: 智能重构命令

**语法**:
```
/refactor <target> [--scope=<file|module|project>] [--strategy=<safe|aggressive>]
```

**参数**:
- `target`: 重构目标
- `--scope`: 范围
  - `file`: 单文件
  - `module`: 模块
  - `project`: 整个项目
- `--strategy`: 策略
  - `safe`: 安全重构
  - `aggressive`: 激进重构

**特性**:
- LSP 支持
- AST-Grep 精准修改
- 架构分析
- 代码地图
- TDD 验证

**示例**:
```
/refactor user-service --scope=module --strategy=safe
```

### /init-deep

**功能**: 自动生成项目知识库

**语法**:
```
/init-deep [--create-new] [--max-depth=N]
```

**参数**:
- `--create-new`: 创建新的知识库
- `--max-depth`: 最大深度

**输出**:
- 分层 AGENTS.md 文件
- 项目结构文档
- 关键组件说明

**使用场景**:
- 新项目启动
- 现有项目优化
- 团队知识共享

### /start-work

**功能**: 从 Prometheus 计划开始执行

**语法**:
```
/start-work [plan-name]
```

**工作流程**:
1. 加载指定计划
2. 解析任务列表
3. 按波次分配任务
4. 监控执行进度

### /handoff

**功能**: 创建会话交接文档

**语法**:
```
/handoff [goal]
```

**输出内容**:
- 当前进度
- 待办事项
- 上下文摘要
- 建议下一步

**使用场景**:
- 跨会话继续工作
- 团队交接
- 任务暂停

### /stop-continuation

**功能**: 停止所有延续机制

**效果**:
- 停止 Ralph Loop
- 停止 Todo 延续
- 停止 Boulder
- 清理状态

## 命令执行流程

```
用户输入命令
    ↓
OpenCode 解析命令
    ↓
加载命令模板
    ↓
注入参数和环境
    ↓
执行命令逻辑
    ↓
返回结果
```

## 自定义命令

### 禁用命令

```yaml
disabled_commands:
  - "ulw-loop"
  - "refactor"
```

### 命令别名

命令通过内置别名提供多种触发方式：
- `ultrawork` = `ulw`
- `ralph-loop` = `ulw-loop`

## 取消命令

### 取消 Ralph Loop

```
/cancel-ralph
```

这将：
1. 停止循环继续
2. 清理循环状态
3. 允许会话正常结束

## 命令与 Agent 交互

命令是用户与 Agent 系统的主要接口：

1. **ultrawork** → 启动 Sisyphus 团队
2. **ralph-loop** → 持续执行模式
3. **/refactor** → Hephaestus 执行重构
4. **/init-deep** → Atlas 生成知识库

每个命令都对应特定的工作流和 Agent 组合。
