export const MODEL_ID = "bcim";
export const definition = [
  "A SuperEngineer combines system-level judgment with AI-assisted execution to turn uncertain needs into reliable, verifiable and maintainable systems. They connect software, compute and model capabilities, and remain accountable for the decisions and outcomes across those boundaries.",
  "SuperEngineer 以系统性判断组织软件、计算与 AI 能力，把尚不完整的需求转化为可运行、可验证、可持续演进的系统，并对关键工程决策及其结果负责。",
];
export const domains = [
  {
    key: "B",
    en: "Backend services",
    zh: "后端服务端",
    short: ["Backend", "后端"],
    low: ["Not claimed", "未声明掌握"],
    high: ["Engineering ownership", "独立负责"],
    detail: [
      "Build APIs and durable business state with explicit transaction, concurrency and failure semantics.",
      "围绕 API 和持久化业务状态，处理事务、并发、一致性与故障语义。",
    ],
    topics: [
      "API and Schema design; transactions and indexes; caches and queues; concurrency, idempotency and asynchronous tasks.",
      "API 与 Schema 设计；事务与索引；缓存与消息队列；并发、幂等与异步任务。",
    ],
    delivery: [
      "A service with a data model, tested interfaces, migrations and failure handling.",
      "包含数据模型、接口测试、迁移脚本和故障处理的业务服务。",
    ],
    proof: [
      "Replay a timed-out write concurrently and demonstrate correct durable state and recovery.",
      "并发重放一次超时写请求，证明持久化状态正确，并说明恢复过程。",
    ],
    boundary: [
      "Own application behavior and business data.",
      "负责应用行为与业务数据。",
    ],
    next: [
      "Implement a transactional API, replay duplicate requests and document recovery.",
      "实现一个事务型接口，回放重复请求并记录恢复过程。",
    ],
  },
  {
    key: "C",
    en: "Cloud & CI/CD",
    zh: "云服务与 CI/CD",
    short: ["Cloud & CI/CD", "云服务与 CI/CD"],
    low: ["Not claimed", "未声明掌握"],
    high: ["Engineering ownership", "独立负责"],
    detail: [
      "Make environments, deployment and operation reproducible across the service lifecycle.",
      "让环境、部署和运行维护在服务生命周期内可重复、可管理。",
    ],
    topics: [
      "Containers and service discovery; network and configuration; CI/CD; release, rollback, logs, metrics and alerts.",
      "容器与服务发现；网络与配置；CI/CD；发布回滚、日志、指标与告警。",
    ],
    delivery: [
      "A reproducible environment, a delivery pipeline, a rollback procedure and operational dashboards.",
      "可重复的环境、交付流水线、回滚流程和运行监控。",
    ],
    proof: [
      "Deploy from a clean environment, introduce a failed release, roll back and locate the fault.",
      "从干净环境部署，注入一次失败发布，完成回滚并定位故障。",
    ],
    boundary: [
      "Own environments and delivery controls; coordinate with runtime and application owners.",
      "负责环境与交付控制，并与运行时及应用负责人协作。",
    ],
    next: [
      "Containerize a service, automate deployment and rehearse a rollback with observable results.",
      "容器化一个服务，自动部署，并用可观测结果完成回滚演练。",
    ],
  },
  {
    key: "I",
    en: "AI infrastructure",
    zh: "AI Infra",
    short: ["AI Infra", "AI Infra"],
    low: ["Not claimed", "未声明掌握"],
    high: ["Engineering ownership", "独立负责"],
    detail: [
      "Run models efficiently and explain the relationship between inference behavior and compute resources.",
      "运行和调优模型，解释推理行为与计算资源之间的关系。",
    ],
    topics: [
      "Accelerators and runtimes; inference engines; model loading; memory and KV cache; batching, parallelism, scheduling and capacity.",
      "加速器与运行时；推理引擎；模型加载；显存与 KV Cache；批处理、并行、调度和容量。",
    ],
    delivery: [
      "An observable inference deployment, benchmark inputs, performance results and a capacity plan.",
      "可观测的推理部署、压测输入、性能结果和容量方案。",
    ],
    proof: [
      "Measure TTFT, token generation rate, throughput and memory, then explain a controlled parameter change.",
      "测量首 Token 延迟、生成速度、吞吐与显存，并解释一次受控参数调整的影响。",
    ],
    boundary: [
      "Own model execution and compute efficiency.",
      "负责模型执行与计算资源效率。",
    ],
    next: [
      "Deploy a model, run a fixed workload and compare batching or memory settings with measured evidence.",
      "部署模型，回放固定负载，用实测证据比较批处理或显存配置。",
    ],
  },
  {
    key: "M",
    en: "MaaS engineering",
    zh: "MaaS",
    short: ["MaaS", "MaaS"],
    low: ["Not claimed", "未声明掌握"],
    high: ["Engineering ownership", "独立负责"],
    detail: [
      "Provide unified model access with tenant governance, routing, quotas and attributable usage.",
      "提供统一模型入口，处理租户治理、路由、配额和可归属的用量。",
    ],
    topics: [
      "Model APIs and protocol adaptation; tenant authentication; routing and failover; quotas and limits; usage metering and cost attribution.",
      "模型 API 与协议适配；租户鉴权；路由与故障切换；配额与限流；用量计量与成本归属。",
    ],
    delivery: [
      "A unified model gateway with tenant policies, route configuration, usage records and operational controls.",
      "具有租户策略、路由配置、用量记录和运行控制的统一模型网关。",
    ],
    proof: [
      "Trace a tenant request through routing, quota enforcement and usage recording; exercise an upstream failure.",
      "跟踪租户请求的路由、配额执行和用量记录，并演练上游故障。",
    ],
    boundary: [
      "Own how model capability is exposed and governed; an inference API alone does not cover this domain.",
      "负责模型能力的提供与治理，仅提供推理接口尚未覆盖这一领域。",
    ],
    next: [
      "Connect two model endpoints, isolate tenant quotas and reconcile per-request usage records.",
      "接入两个模型端点，隔离租户配额，核对逐请求用量。",
    ],
  },
];
export function domainCount(id: number) {
  return [0, 1, 2, 3].filter((bit) => Boolean(id & (1 << bit))).length;
}
export function isSuperEngineer(id: number) {
  return Number.isInteger(id) && id >= 0 && id < 16 && domainCount(id) >= 3;
}
export function domainCode(id: number) {
  return [0, 1, 2, 3].map((bit) => (id & (1 << bit) ? "1" : "0")).join("");
}
export const qualifyingPositions = Array.from(
  { length: 16 },
  (_, id) => id,
).filter(isSuperEngineer);
export const assessment = [
  [
    "Design",
    "设计",
    "Explain scope, interfaces, alternatives and failure cases.",
    "解释边界、接口、备选方案与失败场景。",
  ],
  [
    "Build",
    "实现",
    "Deliver working components and connect them across domains.",
    "完成可用组件，并将不同技术域接通。",
  ],
  [
    "Operate",
    "运行",
    "Deploy, observe, maintain and recover the result.",
    "部署、观测、维护并恢复交付结果。",
  ],
  [
    "Verify",
    "验证",
    "Provide tests, logs, measurements or a failure exercise.",
    "提供测试、日志、测量或故障演练证据。",
  ],
];
