import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  zh: {
    translation: {
      nav: {
        home: '首页',
        docs: '文档',
        agents: 'Agent',
        categories: '分类',
        commands: '命令',
        hooks: 'Hooks',
        config: '配置',
        github: 'GitHub',
      },
      home: {
        title: 'Oh My OpenCode',
        subtitle: 'AI 驱动的开发工作流',
        description: '多模型编排的 AI 开发团队，让 AI 像专业开发团队一样工作',
        quickStart: '快速开始',
        viewDocs: '查看文档',
        features: '核心特性',
        feature1: {
          title: '多模型编排',
          desc: '支持 Claude、Kimi、GLM、GPT 等多种模型，根据任务自动选择最佳模型',
        },
        feature2: {
          title: '专业 Agent 团队',
          desc: 'Sisyphus 指挥、Hephaestus 执行、Prometheus 规划，形成完整开发团队',
        },
        feature3: {
          title: '自动化工作流',
          desc: '输入任务，AI 自动完成分析、规划、执行的全流程',
        },
      },
      agents: {
        title: 'Agent 系统',
        subtitle: '专业化分工的 AI 开发团队',
        sisyphus: {
          title: 'Sisyphus',
          role: '主协调器',
          desc: '整个系统的指挥官，负责理解用户意图、制定任务计划、分配任务给专业 Agent，并协调工作流程。',
        },
        hephaestus: {
          title: 'Hephaestus',
          role: '深度工作者',
          desc: '自主的问题解决者，给目标不给步骤，自行探索代码库并端到端完成任务。',
        },
        prometheus: {
          title: 'Prometheus',
          role: '战略规划师',
          desc: '采用面试式方法，通过提问了解真实需求，生成详细实施计划。',
        },
        oracle: {
          title: 'Oracle',
          role: '决策顾问',
          desc: '提供技术方案建议、方案对比分析、风险评估和最佳实践推荐。',
        },
        librarian: {
          title: 'Librarian',
          role: '文档检索',
          desc: '专注于项目内部文档搜索、外部文档检索、代码注释理解。',
        },
        explore: {
          title: 'Explore',
          role: '代码探索',
          desc: '分析代码结构、追踪依赖关系、理解架构模式、识别关键组件。',
        },
      },
      categories: {
        title: '任务分类与模型',
        subtitle: '智能选择最适合的模型',
        desc: '根据任务类型自动选择最合适的 AI 模型，优化成本和效果。',
        table: {
          category: '分类',
          purpose: '用途',
          model: '默认模型',
          features: '特点',
        },
      },
      commands: {
        title: '命令系统',
        subtitle: '精确控制 AI 工作流',
        desc: '通过内置命令启动和管理 AI 开发流程。',
        list: {
          ultrawork: {
            title: 'ultrawork / ulw',
            desc: '启动完整的 AI 开发团队',
            usage: 'ultrawork <任务描述>',
          },
          ralphLoop: {
            title: 'ralph-loop / ulw-loop',
            desc: '自循环模式，持续工作直到任务完成',
            usage: 'ralph-loop <任务> [--max-iterations=N]',
          },
          refactor: {
            title: '/refactor',
            desc: '智能重构命令',
            usage: '/refactor <目标> [--scope=<范围>]',
          },
          initDeep: {
            title: '/init-deep',
            desc: '自动生成项目知识库',
            usage: '/init-deep [--create-new]',
          },
        },
      },
      hooks: {
        title: 'Hooks 系统',
        subtitle: '63 个扩展点',
        desc: '通过 Hooks 注入到 OpenCode 生命周期，实现丰富的扩展功能。',
      },
      config: {
        title: '配置参考',
        subtitle: '定制你的开发环境',
        desc: '通过配置文件自定义 Agent、Category、命令等行为。',
      },
      footer: {
        desc: 'Oh My OpenCode 是一个开源项目，遵循 SUL-1.0 许可证。',
      },
    },
  },
  en: {
    translation: {
      nav: {
        home: 'Home',
        docs: 'Docs',
        agents: 'Agents',
        categories: 'Categories',
        commands: 'Commands',
        hooks: 'Hooks',
        config: 'Config',
        github: 'GitHub',
      },
      home: {
        title: 'Oh My OpenCode',
        subtitle: 'AI-Driven Development Workflow',
        description: 'Multi-model orchestrated AI development team that works like a professional dev team',
        quickStart: 'Quick Start',
        viewDocs: 'View Docs',
        features: 'Core Features',
        feature1: {
          title: 'Multi-Model Orchestration',
          desc: 'Supports Claude, Kimi, GLM, GPT and more, automatically selects the best model for each task',
        },
        feature2: {
          title: 'Professional Agent Team',
          desc: 'Sisyphus coordinates, Hephaestus executes, Prometheus plans - a complete dev team',
        },
        feature3: {
          title: 'Automated Workflow',
          desc: 'Input a task, AI handles analysis, planning, and execution automatically',
        },
      },
      agents: {
        title: 'Agent System',
        subtitle: 'Specialized AI Development Team',
        sisyphus: {
          title: 'Sisyphus',
          role: 'Main Coordinator',
          desc: 'The commander of the entire system, responsible for understanding user intent, creating task plans, assigning tasks to specialized agents, and coordinating workflows.',
        },
        hephaestus: {
          title: 'Hephaestus',
          role: 'Deep Worker',
          desc: 'An autonomous problem solver - given goals, not steps, explores codebase and completes tasks end-to-end.',
        },
        prometheus: {
          title: 'Prometheus',
          role: 'Strategic Planner',
          desc: 'Uses interview-style approach, asks questions to understand real needs, generates detailed implementation plans.',
        },
        oracle: {
          title: 'Oracle',
          role: 'Decision Advisor',
          desc: 'Provides technical recommendations, scheme comparisons, risk assessments, and best practice suggestions.',
        },
        librarian: {
          title: 'Librarian',
          role: 'Document Search',
          desc: 'Focuses on project documentation search, external docs retrieval, code comment understanding.',
        },
        explore: {
          title: 'Explore',
          role: 'Code Explorer',
          desc: 'Analyzes code structure, traces dependencies, understands architecture patterns, identifies key components.',
        },
      },
      categories: {
        title: 'Categories & Models',
        subtitle: 'Smart Model Selection',
        desc: 'Automatically selects the most suitable AI model based on task type.',
        table: {
          category: 'Category',
          purpose: 'Purpose',
          model: 'Default Model',
          features: 'Features',
        },
      },
      commands: {
        title: 'Command System',
        subtitle: 'Precise AI Workflow Control',
        desc: 'Built-in commands to start and manage AI development workflows.',
        list: {
          ultrawork: {
            title: 'ultrawork / ulw',
            desc: 'Start the complete AI development team',
            usage: 'ultrawork <task description>',
          },
          ralphLoop: {
            title: 'ralph-loop / ulw-loop',
            desc: 'Self-looping mode, continues until task completion',
            usage: 'ralph-loop <task> [--max-iterations=N]',
          },
          refactor: {
            title: '/refactor',
            desc: 'Intelligent refactoring command',
            usage: '/refactor <target> [--scope=<scope>]',
          },
          initDeep: {
            title: '/init-deep',
            desc: 'Auto-generate project knowledge base',
            usage: '/init-deep [--create-new]',
          },
        },
      },
      hooks: {
        title: 'Hooks System',
        subtitle: '63 Extension Points',
        desc: 'Inject into OpenCode lifecycle through hooks for rich extension capabilities.',
      },
      config: {
        title: 'Config Reference',
        subtitle: 'Customize Your Environment',
        desc: 'Customize Agent, Category, and command behavior through configuration files.',
      },
      footer: {
        desc: 'Oh My OpenCode is an open source project under SUL-1.0 license.',
      },
    },
  },
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'zh',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
