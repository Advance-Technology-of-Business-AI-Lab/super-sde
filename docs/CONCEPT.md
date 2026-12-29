# SuperEngineer · BCIM proposal 0.6

## Current definition

A SuperEngineer has practical engineering ownership in at least three of four domains. They connect the domains they own to deliver, run and maintain working AI systems.

SuperEngineer 在后端服务端、云服务与持续交付、AI 基础设施、模型服务平台四个核心技术域中，至少掌握三个，能够贯通相关领域，交付、运行和维护实际可用的 AI 系统。

This threshold is proposed by this project. It is open to discussion and is not an established industry standard, assessment result or certification. Four-domain coverage is wider coverage and does not by itself establish greater depth or engineering quality.

## Four core domains

| Key | Domain | Engineering boundary | Typical evidence |
| --- | --- | --- | --- |
| B | Backend services | APIs, durable business state, transactions, concurrency and recovery | A request replay with correct durable state |
| C | Cloud and CI/CD | Repeatable environments, pipelines, release, observation and rollback | A clean deployment and failed-release recovery |
| I | AI infrastructure | Model execution, accelerators, runtime performance, memory and capacity | Fixed-workload latency, throughput and memory measurements |
| M | MaaS | Unified model access, tenants, routing, quotas, metering and cost attribution | A tenant request traced through policy and usage records |

AI Infra owns how models execute and use compute resources. MaaS owns how their capabilities are exposed, allocated and governed. A simple inference endpoint alone does not establish MaaS engineering coverage.

For each claimed domain, explain design choices, implement working behavior, operate and recover the result, and verify it with tests, logs, measurements or an exercise. AI tools, open-source components and team collaboration can support the work. Ownership means understanding and validating the critical decisions and outputs.

## Five qualifying combinations

The following are suggested profile descriptions. They do not define employment titles or a seniority ladder.

| Display code | Domains | Suggested profile |
| --- | --- | --- |
| 1110 | B + C + I | AI systems engineer |
| 1101 | B + C + M | Model platform engineer |
| 1011 | B + I + M | Model service engineer |
| 0111 | C + I + M | AI platform infrastructure engineer |
| 1111 | B + C + I + M | Four-domain SuperEngineer |

The other eleven positions describe smaller domain combinations and development paths. Zero means that engineering ownership is not claimed in that domain. It does not imply that a person has no knowledge of it or lacks abilities outside this model.

Every selected position explains its definition, capabilities, problem, required knowledge, deliverables, verification evidence and next domain or deeper practice. The full content is maintained in src/concept/domains.ts and src/concept/positions.ts.

## Geometry and coordinates

The diagram has sixteen vertices and thirty-two edges. A display code reads B, C, I, M from left to right. One means a domain is claimed and zero means it is not. At least three ones meet the proposed coverage rule. The geometric rendering maps zero to −1 and one to +1 in four dimensions. The count uses binary domain flags, never the sum of the geometric coordinates.

The implementation stores B in the least significant integer bit, C in the next, then I and M. Display codes are generated from the flags in that order. The qualifying integer indices are 7, 11, 13, 14 and 15.

A rotation changes the camera projection, not a domain claim. An edge changes a single claim. Although the visualization uses independent coordinates, real engineering domains overlap. The choice of geometry does not establish statistical independence.

## Link compatibility

The current coordinate model is identified by model=bcim. A current link can include v=1101, model=bcim, lang=zh and theme=academic. It restores the B+C+M profile and opens its definition.

Previous releases used S/A/O/P for systems understanding, AI collaboration, lifecycle ownership and problem framing. Those remain review perspectives, rather than the current diagram axes. Old position links without model=bcim receive a visible migration notice and start at the overview position. They are not silently interpreted as current domain claims.

## Presentation retained

Academic remains the default. It uses warm paper, green linework, serif typography and plain leader labels. Technology remains a separate appearance with a violet-blue hero and the projected tesseract's translucent faces. Both display the same content. Theme switching preserves selection, view angle and pause state.

The diagram starts stationary. Each vertex and label can open a definition by mouse or keyboard. On small screens only the wide diagram scrolls horizontally. The position index and five-profile list provide alternative selection methods. Original favicons, bookmark icons, social preview, chapter index and reading-progress rule remain available.

## Sources and interpretation

The linked sources document technical concepts and reference implementations. They do not introduce or validate this project's three-domain rule.

- PostgreSQL transactions — https://www.postgresql.org/docs/current/tutorial-transactions.html
- GitHub Actions — https://docs.github.com/en/actions/get-started/understand-github-actions
- vLLM — https://docs.vllm.ai/en/latest/
- LiteLLM gateway — https://docs.litellm.ai/docs/simple_proxy
- Tesseract geometry — https://mathworld.wolfram.com/Tesseract.html
