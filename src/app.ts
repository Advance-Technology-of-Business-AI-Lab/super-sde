import { Ledger } from "./ledger";
import { sequence } from "./sequence";
import { rows, principles } from "./data";
import { draw } from "./figure";
const app = document.querySelector<HTMLElement>("#app")!;
const ids = [
  "",
  "manifesto",
  "atlas",
  "handbook",
  "lab",
  "landscape",
  "rfcs",
  "community",
];
const icons = [
  "M3 3H21V21H3Z M7 7H17V17H7Z M9 0V3M15 0V3M9 21V24M15 21V24M0 9H3M0 15H3M21 9H24M21 15H24",
  "M8 5L1 12L8 19M16 5L23 12L16 19M14 2L10 22",
  "M2 7L12 2L22 7L12 12Z M2 12L12 17L22 12M2 17L12 22L22 17",
  "M12 1L22 7V17L12 23L2 17V7Z M2 7L12 13L22 7M12 13V23M12 1V13",
  "M9 2H15V8H9Z M1 16H7V22H1ZM17 16H23V22H17ZM12 8V12M4 16V12H20V16",
  "M2 3H22V21H2ZM2 9H22M9 9V21",
  "M12 2L21 5V12Q21 18 12 23Q3 18 3 12V5Z M7 12L11 16L17 9",
  "M4 2H10V8H4ZM4 16H10V22H4ZM16 2H22V8H16ZM7 8V16M19 8Q19 14 7 14",
];
function render() {
  let path = location.hash.slice(1).split("/"),
    zh = path[0] === "zh";
  if (zh) path.shift();
  const l = Number(zh),
    t = (a: string, b: string) => (zh ? b : a);
  const page = Math.max(0, ids.indexOf(path[0])),
    i = Number(path[1]) - 1,
    r = rows[i];
  const link = (s = "", cn = zh) => "#" + (cn ? "zh/" : "") + s;
  const titles = zh
    ? [
        "首页",
        "宣言",
        "能力图谱",
        "工程手册",
        "工程实验室",
        "技术生态",
        "提案",
        "社区",
      ]
    : [
        "Home",
        "Manifesto",
        "Atlas",
        "Handbook",
        "Lab",
        "Landscape",
        "RFCs",
        "Community",
      ];
  const atlas = t("Capability Atlas", "能力图谱");
  const name = [
    titles[0],
    t("The Manifesto", "工程宣言"),
    atlas,
    t("Engineering Handbook", "工程手册"),
    t("Engineering Lab", "工程实验室"),
    titles[5],
    t("Requests for Comments", "意见征集"),
    titles[7],
  ][page];
  document.documentElement.lang = zh ? "zh-CN" : "en";
  document.title = page ? name + " · Super SDE" : "Super SDE Initiative";
  const nav = ids
    .map((k, j) =>
      j
        ? `<a href="${link(k)}" ${page === j ? 'aria-current="page"' : ""}>${titles[j]}</a>`
        : "",
    )
    .join("");
  const grid = `<div class="grid">${rows.map((d, j) => `<a class="domain" href="${link("atlas/" + (j + 1))}"><small>0${j + 1}</small><svg viewBox="-1 -1 26 26" aria-hidden="true"><path d="${icons[j]}"/></svg><div><strong>${d[l]}</strong><span>${d[2 + l]}</span></div><b>↗</b></a>`).join("")}</div>`;
  const source = (d: string[]) =>
    `<a class="source" href="${d[11]}" target="_blank" rel="noopener">${d[10]} · ${d[12 + l]} ↗</a>`;
  const section = (h: string, p: string) =>
    `<article><h2>${h}</h2><p>${p}</p></article>`;
  const intro = `<div class="intro"><small>0${page} / SUPER SDE</small><h1>${name}</h1></div>`;
  let body = "";
  if (!page)
    body = `<section class="hero"><div class="copy"><small><i></i>${t("OPEN ENGINEERING INITIATIVE", "开放工程倡议")}　/　V0.1</small>
 <h1>${t("Engineering beyond<br><em>implementation.</em>", "超越代码实现的<br><em>工程能力。</em>")}</h1>
 <p>${t("An open framework for software engineers to build, verify and operate AI-assisted systems.", "面向软件工程师的开放能力框架，探索如何构建、验证和运行 AI 辅助的软件系统。")}</p>
 <div class="actions"><a class="primary" href="${link("atlas")}">${t("Explore the Atlas", "浏览能力图谱")}　→</a><a class="under" href="${link("manifesto")}">${t("Read the Manifesto", "阅读宣言")} ↗</a></div></div>
 <figure><div class="plot"><canvas aria-label="${t("Trefoil knot mesh", "三叶结网格")}"></canvas></div><figcaption><small>${t("FIG. 01　/　TREFOIL KNOT", "图 01　/　三叶结")}</small><button id="rotate" aria-label="${t("Rotate figure", "旋转图形")}">↻</button></figcaption></figure></section>
 <div class="heading"><h2>${atlas}</h2><small>${t("08 ENGINEERING DOMAINS", "八个工程领域")}</small></div>${grid}`;
  if (page === 1)
    body =
      `<p class="lead">${t("A Super Software Development Engineer combines technical depth and AI assistance with responsibility for what reaches users. This is a working definition, open to revision.", "Super SDE 指具备专业深度、善用 AI 并对交付结果负责的软件开发工程师。这一定义仍在讨论中。")}</p>` +
      principles
        .map((d, j) => section("0" + (j + 1) + "　" + d[l], d[l + 2]))
        .join("");
  if (page === 2)
    body =
      (r
        ? `<div class="detail"><small>0${i + 1} / 08</small><h2>${r[l]}</h2><p class="lead">${r[4 + l]}</p><p>${r[6 + l]}</p><p><strong>${t("Evidence", "验证材料")}</strong>　${r[8 + l]}</p>${source(r)}<div class="actions"><a href="${link("atlas")}">← ${t("All domains", "所有领域")}</a><a href="${link("atlas/" + (((i + 1) % 8) + 1))}">${t("Next", "下一个")} →</a></div></div>`
        : `<p>${t("Choose a domain to inspect a design question, a method and the evidence to collect.", "选择一个领域，查看设计问题、验证步骤和交付材料。")}</p>`) +
      grid;
  if (page === 3)
    body =
      `<p class="lead">${t("Field notes for design reviews", "设计评审笔记")}</p>` +
      rows
        .map(
          (d, j) =>
            `<details><summary>${d[4 + l]}</summary><p>${d[6 + l]}</p><p>${d[8 + l]}</p>${source(d)}<p><a href="${link("atlas/" + (j + 1))}">${d[l]} →</a></p></details>`,
        )
        .join("") +
      `<h2>${t("Review a retry policy", "重试策略评审")}</h2><p>${t("Commit the order and its replayable result together. Drop the response after commit and replay the same request concurrently. Verify one order ID, one durable row and an explicit conflict for changed input. Check external charges separately.", "将订单与可重放结果一起提交。提交后丢弃响应，并发重放相同请求。确认只有一个订单 ID 和一行持久化记录，修改输入后应返回冲突。外部扣款需要另行核对。")}</p><div class="actions"><a class="primary" href="${link("lab")}">${t("Try the lab", "打开实验")} →</a>${location.protocol === "file:" || document.body.hasAttribute("data-offline") ? "" : `<a href="./${zh ? "zh/" : ""}review/">${t("Full Starlight guide", "完整 Starlight 指南")} ↗</a>`}</div>`;
  if (page === 4)
    body = `<h2>${t("01 / The missing acknowledgment", "01 / 丢失的响应")}</h2><p>${t("The first order commits, but the response never arrives. Replay the same payload and observe the simulated order ledger.", "第一笔订单已提交，响应却丢失了。重放相同内容，观察模拟订单台账。")}</p>
 
<label>${t("Retry policy", "重试策略")}　<select><option>${t("Reuse request key", "复用请求键")}</option><option>${t("Generate a new key", "生成新请求键")}</option></select></label>
 <div class="actions"><button class="primary" id="retry">${t("Retry request", "重试请求")} ↻</button><button id="reset">${t("Reset", "重置")}</button></div><pre aria-live="polite"></pre><h2>${t("Replay with the same key", "复用请求键的时序")}</h2>${sequence(zh)}<p>${t("This in-memory model assumes atomic uniqueness per account. It does not simulate concurrent transactions, key expiry or third-party payments.", "内存模型假设账号内唯一约束原子生效。未模拟并发事务、键过期和第三方支付。")}</p>${source(rows[1])}`;
  if (page === 5)
    body = `<input type="search" aria-label="${titles[5]}" placeholder="${t("Search by project or domain", "按项目或领域查找")}"><div id="results"></div>`;
  if (page === 6)
    body =
      `<small>${t("DRAFT / RFC 0001", "草案 / RFC 0001")}</small>` +
      section(
        t("Evidence for Atlas entries", "图谱条目的证据要求"),
        t(
          "Proposed rule: every entry includes a failure case, a repeatable check and a primary reference. Try the rule on the retry lab. Would another reviewer know which result would disprove the claim?",
          "建议每个条目包含失败案例、可重复的检查和一手参考资料。以重试实验为例，另一位评审者能否指出哪种结果会推翻结论？",
        ),
      ) +
      section(
        t("Open question", "待讨论"),
        t(
          "For a qualitative study, can an anonymized observation protocol replace an executable test? Record objections and alternatives before accepting the proposal.",
          "对于定性研究，匿名观察方案能否代替可执行测试？采纳前需记录异议和替代方案。",
        ),
      ) +
      `<a class="primary" download="RFC.md" href="data:text/plain;charset=utf-8,${encodeURIComponent(t("# Title\nDraft\n## Problem\n## Proposal\n## Alternatives\n## Evidence\n## Risks and rollback\n## Decision", "# 标题\n草案\n## 问题\n## 方案\n## 备选项\n## 证据\n## 风险与回滚\n## 决策"))}">${t("Download RFC template", "下载 RFC 模板")} ↓</a>`;
  if (page === 7)
    body =
      `<p class="lead">${t("The initiative is in draft. The source package is the starting point for contributions.", "倡议处于草案阶段，可从源码包开始参与。")}</p>` +
      [
        [
          "01 / Reproduce",
          "01 / 复现",
          "Run npm ci, npm test and npm run dev. Pick one Atlas question and record the smallest failing example.",
          "运行 npm ci、npm test 和 npm run dev。选一个图谱问题，记录最小失败用例。",
        ],
        [
          "02 / Propose",
          "02 / 提案",
          "Edit both languages in src/data.ts. For changes to the framework, copy rfcs/template.md and include a counterexample.",
          "在 src/data.ts 同步修改双语内容。修改框架时复制 rfcs/template.md，补充反例。",
        ],
        [
          "03 / Review",
          "03 / 评审",
          "Share a patch with reproduction steps for independent review. Remove secrets and personal data. Keep critique specific to the evidence.",
          "提供补丁和复现步骤，供他人独立评审。移除密钥及个人信息，针对证据讨论。",
        ],
      ]
        .map((d) => section(d[l], d[l + 2]))
        .join("") +
      `<a href="${link("rfcs")}">${t("Read the draft RFC", "查看提案草案")} →</a>`;
  app.innerHTML = `<header><a class="brand" href="${link()}"><svg viewBox="0 0 32 32"><path d="M0 9L16 0L32 9L16 18ZM0 15L4 13L16 20L28 13L32 15L16 24ZM0 21L4 19L16 26L28 19L32 21L16 30Z"/></svg>Super SDE</a><nav>${nav}</nav><a class="lang" href="${link(ids[page] + (page === 2 && r ? "/" + (i + 1) : ""), !zh)}">${zh ? "EN" : "中文"} ⇄</a><button id="menu" aria-expanded="false" aria-label="${t("Menu", "菜单")}">☰</button></header><main>${page ? intro : ""}${body}</main><footer><a href="${link()}">Super SDE Initiative</a><small>${t("WORKING DRAFT", "讨论稿")} / V0.1</small></footer>`;
  const menu = document.getElementById("menu")!;
  menu.onclick = () =>
    menu.setAttribute(
      "aria-expanded",
      String(document.querySelector("nav")!.classList.toggle("open")),
    );
  if (!page) {
    const canvas = document.querySelector("canvas")!;
    let a = 0;
    draw(canvas);
    document.getElementById("rotate")!.onclick = () =>
      draw(canvas, (a += 0.35));
  }
  if (page === 5) {
    const q = document.querySelector("input")!,
      run = () => {
        document.getElementById("results")!.innerHTML =
          rows
            .filter((d) =>
              d.join(" ").toLowerCase().includes(q.value.trim().toLowerCase()),
            )
            .map((d) => section(d[l], source(d)))
            .join("") || t("No matches", "无匹配结果");
      };
    q.oninput = run;
    run();
  }
  if (page === 4) {
    const select = document.querySelector("select")!,
      log = document.querySelector("pre")!;
    let ledger = new Ledger();
    function update(key: string) {
      const { keys, attempts: n } = ledger;
      log.textContent =
        t("Attempts", "请求次数") +
        " " +
        n +
        "  /  " +
        t("Orders", "订单数") +
        " " +
        keys.size +
        "\n" +
        key +
        " → #" +
        (Array.from(keys).indexOf(key) + 1) +
        "  ·  " +
        (keys.size === 1
          ? t("One order", "单笔订单")
          : t("Duplicate orders", "重复订单"));
    }
    document.getElementById("retry")!.onclick = () => {
      update(ledger.retry(select.selectedIndex === 1));
    };
    select.onchange = () => {
      ledger = new Ledger();
      update("K1");
    };
    document.getElementById("reset")!.onclick = () => {
      select.dispatchEvent(new Event("change"));
    };
    update("K1");
  }
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);
render();
