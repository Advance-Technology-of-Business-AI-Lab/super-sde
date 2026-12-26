export const axes = [
  {
    key: "S",
    en: "Systems understanding",
    zh: "系统理解",
    low: ["Component", "组件"],
    high: ["Cross-system", "跨系统"],
    detail: [
      "Reason across interfaces, state, failure modes and architectural trade-offs.",
      "理解接口、状态、故障模式，以及跨系统架构中的取舍。",
    ],
    proof: [
      "Trace a request through its dependencies and explain a failure boundary.",
      "跟踪一次请求及其依赖，解释故障边界。",
    ],
  },
  {
    key: "A",
    en: "AI collaboration",
    zh: "AI 协作",
    low: ["Direct assistance", "直接辅助"],
    high: ["Orchestrated work", "编排协作"],
    detail: [
      "Delegate bounded work to AI, supply context and verify the resulting actions.",
      "为 AI 分配边界明确的任务，提供上下文并验证执行结果。",
    ],
    proof: [
      "Describe the tool permissions, review points and recovery path of an AI workflow.",
      "说明 AI 工作流的工具权限、评审点与恢复路径。",
    ],
  },
  {
    key: "O",
    en: "Lifecycle ownership",
    zh: "交付责任",
    low: ["Implementation", "实现"],
    high: ["Operate & evolve", "运行与演进"],
    detail: [
      "Carry a decision through delivery, operation, recovery and continued change.",
      "将技术决策贯穿交付、运行、恢复和持续演进。",
    ],
    proof: [
      "Explain how a release is observed, rolled back and maintained.",
      "解释一次发布如何被观测、回滚并持续维护。",
    ],
  },
  {
    key: "P",
    en: "Problem framing",
    zh: "问题定义",
    low: ["Given scope", "给定范围"],
    high: ["Defined outcomes", "定义结果"],
    detail: [
      "Connect a user need to constraints, alternatives and observable outcomes.",
      "将用户需求转化为约束、备选方案和可观测的结果。",
    ],
    proof: [
      "Show why the chosen problem matters and what would invalidate the solution.",
      "说明问题为什么值得解决，以及什么结果会推翻当前方案。",
    ],
  },
];
export const positions = [
  ["Implementation practitioner", "实现实践者"],
  ["Systems designer", "系统设计者"],
  ["AI collaborator", "AI 协作者"],
  ["AI systems engineer", "AI 系统工程师"],
  ["Delivery owner", "交付负责人"],
  ["Reliability architect", "可靠性架构师"],
  ["AI delivery engineer", "AI 交付工程师"],
  ["Platform orchestrator", "平台编排者"],
  ["Problem framer", "问题定义者"],
  ["Systems strategist", "系统规划者"],
  ["AI solution designer", "AI 方案设计者"],
  ["Adaptive systems designer", "适应性系统设计者"],
  ["Product engineer", "产品工程师"],
  ["Principal systems engineer", "系统技术负责人"],
  ["AI product engineer", "AI 产品工程师"],
  ["SuperEngineer", "SuperEngineer"],
];
export const principles = [
  [
    "01",
    "Understand before delegating.",
    "先理解，再委托。",
    "Keep a model of the system, its dependencies and its failure modes. AI-generated work still needs an accountable reviewer.",
    "理解系统、依赖和故障模式。AI 生成的工作仍需明确的评审责任。",
  ],
  [
    "02",
    "Make decisions inspectable.",
    "让决策可以审查。",
    "Record assumptions, alternatives and the evidence used to accept an outcome. Keep uncertainty visible.",
    "记录假设、备选项及验收结果所依据的证据，保留尚未解决的不确定性。",
  ],
  [
    "03",
    "Own what reaches people.",
    "对交付给用户的结果负责。",
    "Connect implementation to operation, user needs and the ability to recover when a decision fails.",
    "将实现与运行、用户需求和失败后的恢复能力联系起来。",
  ],
];
export const references = [
  [
    "01",
    "Wolfram MathWorld",
    "Tesseract",
    "https://mathworld.wolfram.com/Tesseract.html",
    "Geometry of the four-dimensional cube.",
    "四维超立方体的几何结构。",
  ],
  [
    "02",
    "Amershi et al. · CHI 2019",
    "Guidelines for Human-AI Interaction",
    "https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/",
    "Human–AI interaction as a design discipline.",
    "将人机交互作为设计问题研究。",
  ],
  [
    "03",
    "Alvidrez · Google SRE",
    "Embracing Risk",
    "https://sre.google/sre-book/embracing-risk/",
    "Reliability, risk and engineering trade-offs.",
    "可靠性、风险与工程取舍。",
  ],
];
