export const capabilityNames = [
  ["Implementation", "工程实现"],
  ["Systems design", "系统设计"],
  ["AI collaboration", "AI 协作"],
  ["AI systems design", "AI 系统设计"],
  ["Delivery ownership", "交付管理"],
  ["Reliability architecture", "可靠性架构"],
  ["AI delivery", "AI 工程交付"],
  ["Platform orchestration", "平台编排"],
  ["Problem framing", "问题定义"],
  ["Systems strategy", "系统规划"],
  ["AI solution design", "AI 方案设计"],
  ["Adaptive system design", "适应性系统设计"],
  ["Product engineering", "产品工程"],
  ["Systems leadership", "系统技术统筹"],
  ["AI product engineering", "AI 产品工程"],
  ["SuperEngineer", "SuperEngineer"],
];
export const positionDefinitions = [
  [
    "Turn an agreed component-level requirement into working, reviewed code, using AI directly when useful. Responsibility centers on implementation within an established scope.",
    "在明确的组件需求内完成可运行、可评审的代码，按需直接使用 AI 辅助，重点承担给定范围内的实现责任。",
  ],
  [
    "Design the interfaces, state transitions and dependency boundaries of several components. Translate an established requirement into a coherent system design.",
    "在既定需求下设计多个组件的接口、状态变化和依赖边界，将需求转化为连贯的系统方案。",
  ],
  [
    "Organize bounded AI tasks around a component implementation. Specify context, tool access and review steps so generated changes can be checked before acceptance.",
    "围绕组件实现组织边界明确的 AI 任务，定义上下文、工具权限和评审步骤，确保生成的改动能够被检查和验收。",
  ],
  [
    "Combine cross-system reasoning with orchestrated AI work. Divide implementation across components while maintaining consistent interfaces and explicit integration checks.",
    "结合跨系统推理和 AI 任务编排，在多个组件之间拆分实现任务，同时保持接口一致并明确集成验收条件。",
  ],
  [
    "Carry a component from implementation through release, observation and recovery. Use direct AI assistance while retaining responsibility for operational results.",
    "负责组件从实现、发布到观测和恢复的生命周期，直接使用 AI 辅助，并对组件的实际运行结果负责。",
  ],
  [
    "Own the operational behavior of a connected system. Make dependencies, failure propagation, recovery procedures and release trade-offs explicit across services.",
    "对相互连接的系统的运行表现负责，明确服务依赖、故障传播、恢复流程以及发布过程中的取舍。",
  ],
  [
    "Operate AI-assisted delivery workflows for a bounded service. Preserve review checkpoints, execution receipts and recovery procedures across build, release and operation.",
    "为边界明确的服务编排 AI 交付流程，在构建、发布和运行中保留评审点、执行回执及恢复流程。",
  ],
  [
    "Coordinate AI work and lifecycle responsibilities across a platform. Keep shared interfaces, execution state, delivery controls and recovery procedures consistent.",
    "在平台范围内协调 AI 任务和生命周期责任，保持共享接口、执行状态、交付控制和恢复流程的一致性。",
  ],
  [
    "Translate a user need into a bounded component problem, with clear constraints and acceptance criteria. Test whether the chosen problem deserves implementation.",
    "将用户需求转化为边界明确的组件问题，定义约束和验收条件，并检验这个问题是否值得投入实现。",
  ],
  [
    "Frame a problem at system scope and compare alternative architectures. Connect user outcomes to dependency choices, data boundaries and technical trade-offs.",
    "在系统范围内定义问题并比较备选架构，将用户结果与依赖选择、数据边界和技术取舍联系起来。",
  ],
  [
    "Define a bounded user problem and design an AI workflow to address it. Establish where AI acts, what a person reviews and how the result is accepted.",
    "定义边界明确的用户问题，并设计解决问题的 AI 工作流，明确 AI 的执行范围、人的评审点和结果验收方式。",
  ],
  [
    "Frame cross-system problems and organize AI-assisted implementation across their boundaries. Revisit the design when assumptions or requirements change.",
    "定义跨系统问题，并跨越系统边界组织 AI 辅助实现，在假设或需求变化时重新审视设计。",
  ],
  [
    "Connect a bounded product need to implementation, release and observed user outcomes. Use operational evidence to revise the original problem definition.",
    "将边界明确的产品需求贯穿实现、发布和用户结果观测，并用实际运行证据修订最初的问题定义。",
  ],
  [
    "Connect system-level problem framing to sustained operation. Make architectural decisions that account for user outcomes, dependencies, reliability and future change.",
    "将系统级问题定义与长期运行联系起来，在架构决策中同时考虑用户结果、系统依赖、可靠性和后续变化。",
  ],
  [
    "Own a bounded AI product outcome from problem framing to operation. Combine workflow orchestration with evaluation, user feedback and recoverable releases.",
    "对边界明确的 AI 产品结果承担从问题定义到运行的责任，将工作流编排与评估、用户反馈和可恢复发布结合起来。",
  ],
  [
    "Integrate cross-system understanding, orchestrated AI collaboration, lifecycle ownership and problem framing. Use this combination to guide consequential engineering decisions and remain accountable for their outcomes.",
    "综合跨系统理解、AI 编排协作、全生命周期责任和问题定义能力，用这一组合支持重要工程决策，并持续对结果负责。",
  ],
];
export const scopeCapabilities = [
  [
    [
      "Explain the component contract, its state and its local failure modes.",
      "解释组件契约、内部状态和局部故障模式。",
    ],
    [
      "Trace dependencies across services and evaluate architectural trade-offs.",
      "跟踪跨服务依赖，评估架构方案的取舍。",
    ],
  ],
  [
    [
      "Use AI directly and review its output against the task requirements.",
      "直接使用 AI，并依据任务要求评审输出。",
    ],
    [
      "Decompose AI work, constrain tool actions and verify intermediate results.",
      "拆解 AI 任务、约束工具执行，并验证中间结果。",
    ],
  ],
  [
    [
      "Deliver reviewed implementation with explicit acceptance checks.",
      "交付经过评审的实现，并明确验收检查。",
    ],
    [
      "Plan release, observation, rollback and ongoing maintenance.",
      "规划发布、运行观测、回滚和持续维护。",
    ],
  ],
  [
    [
      "Work within the given requirements and clarify ambiguities.",
      "在给定需求内工作，并澄清其中的歧义。",
    ],
    [
      "Define the user outcome, constraints and criteria for revising the solution.",
      "定义用户结果、约束和重新审视方案的条件。",
    ],
  ],
];
