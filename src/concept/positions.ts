import { domains, domainCount, isSuperEngineer } from "./domains.ts";
export const capabilityNames = [
  ["No domains claimed", "未声明核心域"],
  ["Backend", "后端服务端"],
  ["Cloud & CI/CD", "云服务与 CI/CD"],
  ["Backend + Cloud", "后端 + 云交付"],
  ["AI Infra", "AI Infra"],
  ["Backend + AI Infra", "后端 + AI Infra"],
  ["Cloud + AI Infra", "云交付 + AI Infra"],
  ["AI systems engineer", "AI 系统工程师"],
  ["MaaS", "MaaS"],
  ["Backend + MaaS", "后端 + MaaS"],
  ["Cloud + MaaS", "云交付 + MaaS"],
  ["Model platform engineer", "模型平台工程师"],
  ["AI Infra + MaaS", "AI Infra + MaaS"],
  ["Model service engineer", "模型服务工程师"],
  ["AI platform infra", "AI 平台基础设施工程师"],
  ["SuperEngineer · BCIM", "SuperEngineer · 四域"],
];
export const positionDefinitions = [
  [
    "No engineering ownership in the four domains is claimed at this position. This does not describe a person’s ability outside this proposed model.",
    "这个位置尚未声明对四个核心域中的任何一域承担工程责任，不用于判断一个人在本模型之外的专业水平。",
  ],
  [
    "Own backend service behavior and durable business state. Design interfaces, transactions, concurrency control and recovery within a defined service boundary.",
    "负责后端服务行为和持久化业务状态，在服务边界内设计接口、事务、并发控制和恢复机制。",
  ],
  [
    "Own repeatable cloud environments and service delivery. Build a pipeline that connects tests, deployment, observation and rollback.",
    "负责可重复的云环境与服务交付，通过流水线连接测试、部署、运行观测和回滚。",
  ],
  [
    "Connect backend implementation to cloud delivery. Maintain the path from data Schema and API changes to an observable, recoverable service release.",
    "贯通后端实现和云交付，将数据 Schema 与接口变化连接到可观测、可恢复的服务发布。",
  ],
  [
    "Own model execution and compute behavior. Deploy and measure inference workloads, then explain memory, latency, throughput and capacity trade-offs.",
    "负责模型执行和计算资源行为，部署并测量推理负载，解释显存、延迟、吞吐与容量之间的取舍。",
  ],
  [
    "Connect business APIs and data handling to model execution. Implement the boundary between a backend service and a measured inference runtime.",
    "将业务 API 和数据处理连接到模型执行，实现后端服务与可测量推理运行时之间的边界。",
  ],
  [
    "Connect cloud delivery to AI compute and inference operation. Make model deployments reproducible and support observed rollout and recovery.",
    "贯通云交付、AI 计算和推理运行，使模型部署可重复，并支持可观测的上线与恢复。",
  ],
  [
    "Own backend services, cloud delivery and AI infrastructure. Deliver and operate business APIs backed by a measured model runtime.",
    "掌握后端服务、云交付和 AI Infra，交付并运行由可测量模型运行时支撑的业务接口。",
  ],
  [
    "Own model access and gateway governance. Configure routing, tenant policies, quota enforcement and attributable usage across model endpoints.",
    "负责模型接入与网关治理，围绕模型端点配置路由、租户策略、配额执行和可归属用量。",
  ],
  [
    "Connect business service state and APIs to a unified model gateway. Keep tenant identity, request records and usage attribution consistent.",
    "将业务服务状态和 API 与统一模型网关连接起来，保持租户身份、请求记录与用量归属一致。",
  ],
  [
    "Deploy and operate a model platform using existing model endpoints. Connect environments and delivery pipelines to tenant governance and usage controls.",
    "使用已有模型端点部署并运行模型平台，将环境和交付流水线与租户治理、用量控制连接起来。",
  ],
  [
    "Own backend services, cloud delivery and MaaS. Build and operate a model platform with business interfaces, tenant controls and attributable usage.",
    "掌握后端服务、云交付和 MaaS，建设并运行具有业务接口、租户控制和用量归属的模型平台。",
  ],
  [
    "Connect model execution to platform access and governance. Explain both inference resource behavior and the gateway policy seen by callers.",
    "贯通模型执行与平台接入治理，同时解释推理资源行为和调用方感知的网关策略。",
  ],
  [
    "Own backend services, AI infrastructure and MaaS. Connect application state, measured inference execution and model gateway governance.",
    "掌握后端服务、AI Infra 和 MaaS，贯通应用状态、可测量推理执行与模型网关治理。",
  ],
  [
    "Own cloud delivery, AI infrastructure and MaaS. Operate a model supply platform spanning compute, inference rollout and tenant-facing governance.",
    "掌握云交付、AI Infra 和 MaaS，运行覆盖计算资源、推理发布和面向租户治理的模型供给平台。",
  ],
  [
    "Own all four domains and their integration. Connect business state, cloud delivery, model execution and platform governance, with evidence for both domain behavior and end-to-end outcomes.",
    "覆盖四个核心域及其集成，连接业务状态、云交付、模型执行和平台治理，并用证据说明各域行为及端到端结果。",
  ],
];
const lowerProblems = [
  [
    "Choose a first domain and a small deliverable to establish evidence.",
    "选择第一个技术域和一个小型交付物，建立可验证的证据。",
  ],
  [
    "Preserve correct service state under duplicate requests and failures.",
    "在重复请求和故障下保持服务状态正确。",
  ],
  [
    "Make a service release repeatable and recoverable across environments.",
    "让服务在不同环境中的发布可重复、可恢复。",
  ],
  [
    "Release an API and database migration without losing recovery options.",
    "发布接口和数据库迁移，并保留明确的恢复路径。",
  ],
  [
    "Explain why an inference service is slow or runs out of memory.",
    "解释推理服务延迟或显存不足的原因。",
  ],
  [
    "Connect a transactional application to an inference endpoint with explicit timeout behavior.",
    "为事务型应用接入推理端点，明确超时行为。",
  ],
  [
    "Deploy and recover a model runtime with reproducible resource settings.",
    "使用可重复的资源配置部署和恢复模型运行时。",
  ],
  ["", ""],
  [
    "Govern access and usage across more than one model endpoint.",
    "治理多个模型端点的调用权限与用量。",
  ],
  [
    "Associate application requests with tenant identity and model usage.",
    "将应用请求与租户身份和模型用量对应起来。",
  ],
  [
    "Operate a model gateway across environments and upstream failures.",
    "跨环境运行模型网关，并处理上游故障。",
  ],
  ["", ""],
  [
    "Link runtime metrics to caller-facing model routing and limits.",
    "把运行时指标与调用方的模型路由、限额联系起来。",
  ],
  ["", ""],
  ["", ""],
  ["", ""],
];
type Pair = string[];
type Detail = { problem: Pair; deliverables: Pair[]; evidence: Pair[] };
const integrated: Record<number, Detail> = {
  7: {
    problem: [
      "Serve a real business workflow on self-managed inference and release it through a recoverable pipeline.",
      "让实际业务流程使用自建推理服务，并通过可恢复的流水线发布。",
    ],
    deliverables: [
      ["A business API and data Schema.", "业务 API 与数据 Schema。"],
      [
        "An inference deployment and workload benchmark.",
        "推理部署与负载压测。",
      ],
      [
        "A delivery pipeline, dashboards and rollback procedure.",
        "交付流水线、监控与回滚流程。",
      ],
    ],
    evidence: [
      [
        "Trace one API request from durable state to inference output.",
        "跟踪一次 API 请求从持久化状态到推理输出的全过程。",
      ],
      [
        "Compare inference latency, throughput and memory under a fixed workload.",
        "在固定负载下比较推理延迟、吞吐和显存。",
      ],
      [
        "Exercise a failed release and demonstrate recovery.",
        "演练失败发布并证明能够恢复。",
      ],
    ],
  },
  11: {
    problem: [
      "Offer several model providers through one business-facing platform with tenant isolation and measured usage.",
      "通过统一业务平台提供多个模型供应方，并完成租户隔离和用量记录。",
    ],
    deliverables: [
      [
        "A model gateway and tenant management service.",
        "模型网关与租户管理服务。",
      ],
      [
        "Routing, quota policies and usage records.",
        "路由、配额策略和用量记录。",
      ],
      [
        "An environment pipeline and recovery procedure.",
        "环境交付流水线与恢复流程。",
      ],
    ],
    evidence: [
      [
        "Trace tenant identity and policy decisions for one request.",
        "跟踪一个请求的租户身份与策略决策。",
      ],
      [
        "Reconcile request-level usage with tenant totals, including failed requests.",
        "核对逐请求用量与租户汇总，并覆盖失败请求。",
      ],
      [
        "Fail an upstream endpoint and verify route behavior after a release.",
        "让上游端点故障，验证发布后的路由行为。",
      ],
    ],
  },
  13: {
    problem: [
      "Connect a business application to governed model access and a locally operated inference runtime.",
      "将业务应用连接到受治理的模型入口和自行运行的推理运行时。",
    ],
    deliverables: [
      [
        "Application APIs and request-state records.",
        "应用 API 和请求状态记录。",
      ],
      [
        "A measured inference runtime and its model gateway adapter.",
        "经测量的推理运行时及模型网关适配。",
      ],
      [
        "Tenant policies and a cross-layer request trace.",
        "租户策略和跨层请求追踪。",
      ],
    ],
    evidence: [
      [
        "Follow the same request ID through the application, gateway and inference service.",
        "用同一请求 ID 贯通应用、网关和推理服务。",
      ],
      [
        "Connect a gateway timeout to runtime queueing or execution evidence.",
        "将网关超时与运行时排队或执行证据对应起来。",
      ],
      [
        "Verify quotas and token usage while varying inference settings.",
        "调整推理配置时核验配额和 Token 用量。",
      ],
    ],
  },
  14: {
    problem: [
      "Supply governed model capacity across compute resources, deployment environments and tenant-facing routes.",
      "跨计算资源、部署环境和面向租户的路由，提供受治理的模型容量。",
    ],
    deliverables: [
      [
        "A model deployment pipeline and resource configuration.",
        "模型部署流水线与资源配置。",
      ],
      [
        "Runtime monitoring, capacity measurements and recovery procedures.",
        "运行时监控、容量测量和恢复流程。",
      ],
      [
        "Gateway routing, quota policies and usage telemetry.",
        "网关路由、配额策略与用量观测。",
      ],
    ],
    evidence: [
      [
        "Roll a model runtime forward and back while observing gateway behavior.",
        "升级并回滚模型运行时，同时观测网关行为。",
      ],
      [
        "Relate tenant demand to compute saturation and capacity limits.",
        "将租户需求与计算资源饱和及容量限制联系起来。",
      ],
      [
        "Exercise a runtime outage and check routing and usage records.",
        "演练运行时故障，并检查路由和用量记录。",
      ],
    ],
  },
  15: {
    problem: [
      "Deliver an AI service whose business state, release process, model runtime and platform controls work coherently together.",
      "交付业务状态、发布过程、模型运行时和平台控制相互协调的 AI 服务。",
    ],
    deliverables: [
      [
        "A business service with an explicit data and API Schema.",
        "具有明确数据与 API Schema 的业务服务。",
      ],
      [
        "Reproducible cloud and model deployment pipelines.",
        "可重复的云服务与模型部署流水线。",
      ],
      [
        "Measured inference capacity and a governed model gateway.",
        "实测推理容量和受治理的模型网关。",
      ],
      ["A cross-domain incident and recovery record.", "跨域故障与恢复记录。"],
    ],
    evidence: [
      [
        "Follow a real request across all four domains and reconcile its state and usage.",
        "跟踪真实请求经过四个技术域，并核对状态与用量。",
      ],
      [
        "Change a model or release and explain its downstream latency, cost and reliability effects.",
        "变更模型或发布，解释其对延迟、成本与可靠性的影响。",
      ],
      [
        "Demonstrate recovery without losing business or metering consistency.",
        "证明恢复过程保持业务与计量一致性。",
      ],
    ],
  },
};
export function profile(id: number) {
  const claimed = domains.filter((_, j) => Boolean(id & (1 << j))),
    missing = domains.filter((_, j) => !(id & (1 << j)));
  return {
    count: domainCount(id),
    qualifies: isSuperEngineer(id),
    claimed,
    missing,
    definition: positionDefinitions[id],
    problem: integrated[id]?.problem || lowerProblems[id],
    knowledge: claimed.map((d) => [
      d.en + " · " + d.topics[0],
      d.zh + " · " + d.topics[1],
    ]),
    deliverables:
      integrated[id]?.deliverables || claimed.map((d) => d.delivery),
    evidence: integrated[id]?.evidence || claimed.map((d) => d.proof),
    next: missing.length
      ? missing.map((d) => [d.en + " · " + d.next[0], d.zh + " · " + d.next[1]])
      : [
          [
            "Deepen a chosen domain and verify harder integration scenarios. Four-domain coverage alone does not imply a higher engineering level.",
            "继续深化所选领域，验证更复杂的集成场景。覆盖四域本身不代表更高的工程水平。",
          ],
        ],
  };
}
export const scopeCapabilities = domains.map((d) => [
  [
    "No engineering ownership is claimed here. Suggested next step: " +
      d.next[0],
    "此处未声明掌握。建议补足方向：" + d.next[1],
  ],
  [d.detail[0], d.detail[1]],
]);
