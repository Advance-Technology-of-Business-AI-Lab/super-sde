import { icon, positionFromCode } from "./concept/icons";
import {
  capabilityNames,
  positionDefinitions,
  scopeCapabilities,
} from "./concept/positions";
import { layoutLabels } from "./concept/labels";
import { resolveTheme, THEME_KEY, type Theme } from "./concept/theme";
import { axes, positions, principles, references } from "./concept/content";
import { vertices, edges, faces, project } from "./concept/model";
const app = document.querySelector<HTMLElement>("#app")!;
const repo =
  "https://github.com/Advance-Technology-of-Business-AI-Lab/super-sde";
const code = (i: number) =>
  vertices[i].map((v) => (v > 0 ? "1" : "0")).join("");
let cancel = () => {};
let savedTheme: string | null = null;
try {
  savedTheme = localStorage.getItem(THEME_KEY);
} catch {}
let theme = resolveTheme(
  new URLSearchParams(location.search).get("theme"),
  savedTheme,
);
document.documentElement.dataset.theme = theme;

function render() {
  cancel();
  const zh =
      new URLSearchParams(location.search).get("lang") === "zh" ||
      location.hash.startsWith("#zh"),
    lang = Number(zh),
    t = (a: string, b: string) => (zh ? b : a);
  let selected = positionFromCode(
      new URLSearchParams(location.search).get("v"),
    ),
    yaw = 0.58,
    pitch = -0.38,
    fourth = 0.2,
    auto = false,
    frame = 0,
    previous = 0,
    visible = true;
  document.documentElement.lang = zh ? "zh-CN" : "en";
  document.title = "SuperEngineer — SuperOne / An open engineering concept";
  const glyph =
    '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 11L20 2L36 11V29L20 38L4 29ZM13 16L20 12L27 16V24L20 28L13 24ZM4 11L13 16M20 2V12M36 11L27 16M36 29L27 24M20 38V28M4 29L13 24M13 16L20 20L27 16M20 20V28"/></svg>';
  app.innerHTML = `<div class="reading-progress" aria-hidden="true"><span></span></div><a class="skip" href="#concept">${t("Skip to concept", "跳到概念正文")}</a><header><a href="#concept" class="brand">${glyph}<span>SUPER<span class="brand-one">ONE</span><small>THE SUPERENGINEER INITIATIVE</small></span></a><nav aria-label="${t("Main navigation", "主导航")}"><a href="#concept">${t("The concept", "概念")}</a><a href="#hyperspace">${t("Capability space", "能力空间")}</a><a href="#notes">${t("Research notes", "研究注记")}</a></nav><div class="header-end"><div class="appearance" role="group" aria-label="${t("Visual style", "视觉风格")}"><button data-theme-choice="academic">${t("Academic", "学术")}</button><button data-theme-choice="technology">${t("Technology", "科技")}</button></div><button id="language">${zh ? "EN" : "中"} <span>↗</span></button><a class="source-link" href="${repo}" target="_blank" rel="noopener">GitHub ↗</a></div></header>
 <nav class="chapter-index" aria-label="${t("On this page", "章节索引")}"><span>${icon("book")}${t("IN THIS STUDY", "本页索引")}</span>${[
   ["hyperspace", "01", t("Capability space", "能力空间")],
   ["definition", "02", t("Definition", "概念定义")],
   ["principles", "03", t("Commitments", "工程原则")],
   ["notes", "04", t("Notes", "研究注记")],
 ]
   .map(
     ([id, n, label]) =>
       `<a href="#${id}" data-chapter="${id}"><small>${n}</small>${label}</a>`,
   )
   .join(
     "",
   )}<a class="to-top" href="#concept" aria-label="${t("Back to the concept", "返回开头")}">${icon("up")}</a></nav><main><div class="edition"><span><i class="live"></i>${t("AN OPEN CONCEPT IN SOFTWARE ENGINEERING", "软件工程开放概念提案")}</span><span>CONCEPT STUDY 001　/　<span class="revision">V0.5</span></span></div>
 <section class="hero" id="concept"><div class="hero-text"><div class="eyebrow">HUMAN JUDGMENT × MACHINE INTELLIGENCE</div><h1>Super<span>Engineer<span class="period">.</span></span></h1><p class="hero-statement">${t("One mind.<br>Multiple dimensions.", "一个主体。<br>多维工程能力。")}</p><p class="hero-description">${t("A proposed model of the engineer who connects systems understanding, AI collaboration, lifecycle ownership and problem framing.", "连接系统理解、AI 协作、交付责任与问题定义，我们尝试用四个维度描述未来工程师。")}</p><a href="#hyperspace" class="enter">${t("Enter the capability space", "进入能力空间")} <span>↘</span></a><div class="hero-note"><span>SUPERONE</span><p>${t("The visual study of SuperEngineer.<br>A working concept, open to discussion.", "SuperEngineer 的可视化探索。<br>一个可供讨论、持续修订的工作概念。")}</p></div></div>
 <div class="dimension-ribbon"><div class="ribbon-caption">${icon("cube")}<span>${t("FOUR DIMENSIONS.<br>ONE ENGINEERING PRACTICE.", "四个维度。<br>同一种工程实践。")}</span></div>${axes.map((a, j) => `<a href="#axis-${a.key.toLowerCase()}" class="dimension-link">${icon(["systems", "ai", "ownership", "framing"][j])}<span><small>${a.key} / 0${j + 1}</small><strong>${zh ? a.zh : a.en}</strong></span><b>↘</b></a>`).join("")}</div>
 <div class="instrument" id="hyperspace"><div class="figure-head"><span>FIG. 01　/　THE CAPABILITY TESSERACT</span><span class="figure-tag">${vertices.length} VERTICES · ${edges.length} EDGES</span><span class="telemetry"><i class="live"></i><span id="motion-state"></span></span></div><div class="viewport" tabindex="0" role="region" aria-label="${t("Capability diagram. Scroll horizontally on small screens.", "能力图，窄屏可横向滚动查看。")}"><div class="coordinate top-left">S · A · O · P<br>ℝ⁴ → ℝ³ → ℝ²</div><div class="coordinate top-right">16 VERTICES<br>32 CONNECTIONS</div><svg id="space" viewBox="-170 -15 1240 680" role="group" aria-label="${t("Interactive tesseract. Drag to rotate; select a capability label to inspect its capability combination.", "交互式超立方体，拖动旋转，选择能力名称查看能力组合。")}"><defs><linearGradient id="surface" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c7c5ff" stop-opacity=".48"/><stop offset=".5" stop-color="#8f74f3" stop-opacity=".09"/><stop offset="1" stop-color="#6a9fff" stop-opacity=".25"/></linearGradient><radialGradient id="halo"><stop stop-color="#4ae6cf" stop-opacity=".11"/><stop offset="1" stop-color="#4ae6cf" stop-opacity="0"/></radialGradient><filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4"/></filter></defs><circle cx="450" cy="325" r="290" fill="url(#halo)"/><g class="guides" aria-hidden="true"><path d="M80 325H820M450 55V595"/><ellipse cx="450" cy="325" rx="330" ry="245"/><circle cx="450" cy="325" r="200"/></g><g id="faces" aria-hidden="true"></g><g id="edges"></g><g id="vertices"></g><g id="leaders" aria-hidden="true"></g><g id="capability-labels"></g></svg><div class="figure-bottom"><span>${t("SELECT A CAPABILITY · DRAG TO ROTATE", "点选能力名称 · 拖动旋转 · 窄屏可横向查看")}</span><span>t = <b id="rotation-value">0.20</b> rad</span></div></div><div class="instrument-controls"><button id="motion"></button><button id="reset">${t("Reset view", "重置视角")} ↺</button><label for="fourth">${t("4D rotation", "四维旋转")}</label><input id="fourth" type="range" min="0" max="628" value="20" aria-label="${t("Rotation in the systems and problem-framing plane", "系统理解与问题定义平面的旋转角度")}"/></div><div class="figure-caption"><b>Q₄</b><p>${t("Each vertex combines four capability scopes. Edges change one scope at a time. The projection is geometric; the capability interpretation is our proposal.", "每个顶点对应四种能力范围的组合，每条边只改变一种范围。投影遵循几何规则，能力含义由本提案定义。")}</p></div></div></section>
 <section class="inspector" id="capabilities" aria-label="${t("Selected capability combination", "已选能力组合")}"><div class="selection-header"><div><div class="eyebrow">${t("SELECTED POSITION", "当前能力位置")} <span id="position-code"></span></div><h2 id="position-title"></h2><p id="position-summary" aria-live="polite"></p></div><div class="coordinates"><span>v ∈ {−1, +1}⁴</span><strong id="tuple"></strong><small>${t("Illustrative scope, qualitative model", "示意性能力范围 · 定性模型")}</small><button id="copy-position" class="copy-position">${icon("link")}<span>${t("Copy position link", "复制当前位置链接")}</span></button><span id="copy-status" class="copy-status" role="status"></span><input id="share-fallback" class="share-fallback" type="text" readonly hidden aria-label="${t("Position link to copy", "可复制的位置链接")}"/></div></div><details id="capability-detail"><summary>${t("Definition and capabilities", "展开定义与能力说明")} <span>+</span></summary><div class="capability-copy"><article><h3>${t("Working definition", "具体定义")}</h3><p id="capability-definition"></p></article><article><h3>${t("Observable capabilities", "具体能力表现")}</h3><ul id="capability-skills"></ul></article></div><p class="capability-footnote">${t("These positions describe illustrative combinations within this proposal. They are not an industry job-level standard.", "这些位置描述本提案中的示意性能力组合，不构成行业职级标准。")}</p></details><div class="axis-grid">${axes.map((a, j) => `<article class="axis" id="axis-${a.key.toLowerCase()}"><div class="axis-name"><span class="axis-letter">${icon(["systems", "ai", "ownership", "framing"][j])}</span><h3>${zh ? a.zh : a.en}</h3><span>0${j + 1}</span></div><div class="scope-toggle" role="group" aria-label="${zh ? a.zh : a.en}"><button data-axis="${j}" data-value="0">${a.low[lang]}</button><button data-axis="${j}" data-value="1">${a.high[lang]}</button></div><p>${a.detail[lang]}</p><details><summary>${t("A question to examine", "一个可检验的问题")} ↗</summary><p>${a.proof[lang]}</p></details></article>`).join("")}</div><details class="positions"><summary>${t("Browse all 16 positions", "浏览全部 16 个位置")} <span>+</span></summary><div class="position-grid">${positions.map((p, i) => `<button data-position="${i}"><span>${code(i)}</span>${p[lang]} <b>↗</b></button>`).join("")}</div></details></section>
 <section class="abstract" id="definition"><div class="section-label">02 / ${t("WORKING DEFINITION", "工作定义")}</div><div><h2>${t("An expanded scope<br>of engineering agency.", "扩展工程师的<br>行动与责任范围。")}</h2><p class="definition">${t("A SuperEngineer uses technical depth and AI collaboration to frame consequential problems, shape coherent systems and take responsibility for their delivery and evolution.", "SuperEngineer 以技术深度和 AI 协作能力定义值得解决的问题，构建连贯的系统，并对系统的交付与演进承担责任。")}</p><p>${t("The proposal treats these capabilities as connected dimensions. Their expression depends on the task, the team and the environment. Movement through the space represents a change in scope.", "本提案将这些能力视为相互联系的维度。能力如何发挥，取决于任务、团队和环境。在空间中的移动，表示职责范围发生变化。")}</p><div class="equation"><span>𝒞 = S × A × O × P</span><small>${t("Cartesian product of four qualitative dimensions. No numerical performance score is implied.", "四个定性维度的笛卡尔积，不表示数值化的绩效得分。")}</small></div></div></section>
 <section class="principles" id="principles"><div class="section-label">03 / ${t("THREE COMMITMENTS", "三项原则")}</div><div class="principle-list">${principles.map((p) => `<article><span>${p[0]}</span><div><h3>${p[1 + lang]}</h3><p>${p[3 + lang]}</p></div></article>`).join("")}</div></section>
 <section class="notes" id="notes"><div class="section-label">04 / ${t("RESEARCH NOTES", "研究注记")}</div><div><h2>${t("A proposition.<br>An invitation to examine it.", "提出一种可能。<br>邀请你一起审视。")}</h2><div class="note-columns"><article><h3>${t("Why a hypercube?", "为什么是超立方体？")}</h3><p>${t("A tesseract has four independent coordinate directions, 16 vertices and 32 edges. It offers a compact way to inspect combinations and adjacent changes. The two poles of an axis describe contrasting scopes; real work also occupies the continuum between them.", "四维超立方体包含四条独立坐标方向、16 个顶点和 32 条边。它可以紧凑地呈现组合及相邻变化。轴两端描述不同的范围，实际工作也分布在两端之间的连续空间。")}</p></article><article><h3>${t("What remains open?", "哪些问题仍然开放？")}</h3><p>${t("The choice of axes, their independence and the labels for each position remain proposals. The model has no psychometric or predictive validation. Position labels describe scenarios and do not establish job titles or levels.", "坐标轴的选择、独立性和位置命名仍属提案。模型尚无心理测量学或预测效度验证。位置名称用于描述情境，并不构成职级体系。")}</p></article></div><h3 class="refs-title">${t("Related reading", "相关阅读")}</h3><p class="reference-note">${t("These sources inform the geometry and engineering context. They do not introduce or validate the SuperEngineer model.", "以下资料提供几何与工程背景，并未提出或验证 SuperEngineer 模型。")}</p><ol class="references">${references.map((r) => `<li><span>[${r[0]}]</span><div><small>${r[1]}</small><a href="${r[3]}" target="_blank" rel="noopener">${r[2]} ↗</a><p>${r[4 + lang]}</p></div></li>`).join("")}</ol></div></section>
 <section class="invitation"><span class="section-label">OPEN QUESTION / 001</span><h2>${t("What changes when an engineer<br>can orchestrate intelligence?", "当工程师可以编排智能，<br>能力的边界会如何改变？")}</h2><p>${t("Challenge an axis. Suggest a different interpretation. Open an issue with your argument.", "质疑一个维度，提出另一种解释。欢迎在 GitHub Issue 中展开你的观点。")}</p><a class="enter" href="${repo}/issues/new?title=SuperEngineer%20concept%20discussion" target="_blank" rel="noopener">${t("Discuss the concept on GitHub", "在 GitHub 讨论这个概念")} ↗</a></section>
 </main><footer><span class="footer-brand">${icon("cube")}SUPERONE <span class="muted">/</span> SUPERENGINEER</span><span>${t("A conceptual proposal by", "概念提案来自")} <a href="https://github.com/Advance-Technology-of-Business-AI-Lab">Advance Technology of Business AI Lab</a></span><a href="${repo}">SOURCE ↗</a></footer>`;
  const $ = (s: string) => document.querySelector<HTMLElement>(s)!;
  const svg = $("#space") as unknown as SVGSVGElement;
  const ns = "http://www.w3.org/2000/svg";
  const surfaces = faces.map(() => {
    const p = document.createElementNS(ns, "polygon");
    $("#faces").appendChild(p);
    return p;
  });
  function applyTheme(next: Theme, persist = false) {
    theme = next;
    const favicon = document.querySelector<HTMLLinkElement>("#brand-favicon");
    if (favicon)
      favicon.href = new URL(
        `icons/favicon-${next}.svg?v=05`,
        new URL(import.meta.env.BASE_URL.replace(/\/?$/, "/"), location.href),
      ).href;
    document.documentElement.dataset.theme = next;
    for (const button of app.querySelectorAll<HTMLButtonElement>(
      "[data-theme-choice]",
    ))
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.themeChoice === theme),
      );
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "academic" ? "#f6f5ef" : "#f9f9fb");
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {}
      const u = new URL(location.href);
      u.searchParams.set("theme", next);
      history.replaceState(null, "", u);
    }
  }
  for (const button of app.querySelectorAll<HTMLButtonElement>(
    "[data-theme-choice]",
  ))
    button.onclick = () => {
      applyTheme(button.dataset.themeChoice as Theme, true);
      paint();
    };
  applyTheme(theme);
  const lines = edges.map(() => {
    const e = document.createElementNS(ns, "line");
    $("#edges").appendChild(e);
    return e;
  });
  const leaders = vertices.map(() => {
    const p = document.createElementNS(ns, "path");
    $("#leaders").appendChild(p);
    return p;
  });
  const labels = vertices.map((_, i) => {
    const g = document.createElementNS(ns, "g");
    g.setAttribute("role", "button");
    g.setAttribute("tabindex", "0");
    g.setAttribute("aria-label", capabilityNames[i][lang]);
    g.setAttribute("aria-controls", "capability-detail");
    g.classList.add("capability-label");
    g.innerHTML = `<rect x="-224" y="-23" width="224" height="46"/><text class="label-code" y="-4">${code(i)}</text><text class="label-name" y="17">${capabilityNames[i][lang]}</text>`;
    g.onclick = () => choose(i, true);
    g.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        choose(i, true);
      }
    };
    $("#capability-labels").appendChild(g);
    return g;
  });
  const nodes = vertices.map((_, i) => {
    const g = document.createElementNS(ns, "g");
    g.setAttribute("role", "button");
    g.setAttribute("tabindex", "0");
    g.classList.add("vertex");
    g.innerHTML = `<circle class="hit" r="23"/><circle class="node-aura" r="11"/><circle class="node" r="4"/>`;
    g.addEventListener("click", () => choose(i, true));
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        choose(i, true);
      }
    });
    $("#vertices").appendChild(g);
    return g;
  });
  function choose(i: number, reveal = false) {
    selected = i;
    if (reveal) {
      auto = false;
      motion();
      const detail = $("#capability-detail") as HTMLDetailsElement;
      detail.open = true;
      requestAnimationFrame(() =>
        detail.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
          block: "center",
        }),
      );
    }
    update();
    paint();
  }
  function update() {
    $("#position-code").textContent = " / " + code(selected);
    $("#position-title").textContent = capabilityNames[selected][lang];
    $("#capability-definition").textContent =
      positionDefinitions[selected][lang];
    $("#capability-skills").innerHTML = axes
      .map(
        (axis, j) =>
          `<li><strong>${zh ? axis.zh : axis.en}</strong><span>${scopeCapabilities[j][Number(Boolean(selected & (1 << j)))][lang]}</span></li>`,
      )
      .join("");
    labels.forEach((label, i) => {
      label.classList.toggle("selected", i === selected);
      label.setAttribute("aria-pressed", String(i === selected));
      label.setAttribute(
        "aria-expanded",
        String(
          i === selected &&
            ($("#capability-detail") as HTMLDetailsElement).open,
        ),
      );
    });
    $("#tuple").textContent =
      "(" +
      vertices[selected].map((v) => (v > 0 ? "+1" : "−1")).join(", ") +
      ")";
    $("#position-summary").textContent =
      selected === 15
        ? t(
            "The proposed synthesis: reason across systems, orchestrate AI, own the lifecycle and define the problem.",
            "本提案的综合位置：跨系统思考、编排 AI、承担全周期责任，并定义问题。",
          )
        : t(
            "A scenario combining the four scopes below. Select a pole to move along one dimension.",
            "这个情境由下面四种能力范围组合而成。选择轴的另一端，沿对应维度移动。",
          );
    for (const b of app.querySelectorAll<HTMLButtonElement>("[data-axis]")) {
      const j = Number(b.dataset.axis),
        value = Number(b.dataset.value);
      b.setAttribute(
        "aria-pressed",
        String(Number(Boolean(selected & (1 << j))) === value),
      );
    }
    for (const b of app.querySelectorAll<HTMLButtonElement>("[data-position]"))
      b.setAttribute(
        "aria-pressed",
        String(Number(b.dataset.position) === selected),
      );
    nodes.forEach((n, i) => {
      n.classList.toggle("selected", i === selected);
      n.setAttribute("aria-pressed", String(i === selected));
      n.setAttribute("aria-label", code(i) + " " + positions[i][lang]);
    });
  }
  function paint() {
    const points = vertices.map((v) => project(v, yaw, pitch, fourth));
    if (theme === "technology") {
      const order = faces
        .map((face, i) => ({
          i,
          z: face.reduce((sum, j) => sum + points[j].z, 0),
        }))
        .sort((a, b) => a.z - b.z);
      for (const { i } of order) {
        surfaces[i].setAttribute(
          "points",
          faces[i].map((j) => `${points[j].x},${points[j].y}`).join(" "),
        );
        $("#faces").appendChild(surfaces[i]);
      }
    }
    lines.forEach((line, j) => {
      const [a, b] = edges[j];
      line.setAttribute("x1", String(points[a].x));
      line.setAttribute("y1", String(points[a].y));
      line.setAttribute("x2", String(points[b].x));
      line.setAttribute("y2", String(points[b].y));
      line.classList.toggle("connected", a === selected || b === selected);
      line.style.opacity = String(
        a === selected || b === selected
          ? 0.95
          : Math.max(
              0.12,
              Math.min(0.5, 0.3 + (points[a].z + points[b].z) * 0.05),
            ),
      );
    });
    nodes.forEach((node, i) => {
      node.setAttribute(
        "transform",
        `translate(${points[i].x},${points[i].y})`,
      );
    });
    const placed = layoutLabels(points);
    labels.forEach((label, i) => {
      const p = placed[i];
      label.setAttribute("transform", `translate(${p.x},${p.y})`);
      label.querySelector("rect")!.setAttribute("x", p.left ? "-224" : "0");
      for (const text of label.querySelectorAll("text")) {
        text.setAttribute("text-anchor", p.left ? "end" : "start");
        text.setAttribute("x", p.left ? "-10" : "10");
      }
      leaders[i].setAttribute(
        "d",
        `M${points[i].x} ${points[i].y}L${p.left ? 105 : 795} ${p.y}H${p.x}`,
      );
      leaders[i].classList.toggle("selected", i === selected);
    });
    $("#rotation-value").textContent = fourth.toFixed(2);
  }
  function motion() {
    $("#motion").textContent = auto
      ? t("Pause rotation Ⅱ", "暂停旋转 Ⅱ")
      : t("Resume rotation ▷", "继续旋转 ▷");
    $("#motion").setAttribute("aria-pressed", String(auto));
    $("#motion-state").textContent = auto ? "ROTATING IN 4D" : "STATIC VIEW";
  }
  const slider = $("#fourth") as HTMLInputElement;
  slider.oninput = () => {
    auto = false;
    fourth = Number(slider.value) / 100;
    motion();
    paint();
  };
  $("#motion").onclick = () => {
    auto = !auto;
    motion();
  };
  $("#reset").onclick = () => {
    yaw = 0.58;
    pitch = -0.38;
    fourth = 0.2;
    slider.value = "20";
    auto = false;
    motion();
    paint();
  };
  for (const b of app.querySelectorAll<HTMLButtonElement>("[data-axis]"))
    b.onclick = () => {
      const bit = 1 << Number(b.dataset.axis);
      choose(Number(b.dataset.value) ? selected | bit : selected & ~bit);
    };
  for (const b of app.querySelectorAll<HTMLButtonElement>("[data-position]"))
    b.onclick = () => choose(Number(b.dataset.position), true);
  $("#language").onclick = () => {
    const u = new URL(location.href);
    if (zh) u.searchParams.delete("lang");
    else u.searchParams.set("lang", "zh");
    u.hash = "concept";
    history.replaceState(null, "", u);
    render();
  };
  let pointer: { x: number; y: number; id: number } | null = null;
  svg.addEventListener("pointerdown", (e) => {
    if ((e.target as Element).closest(".vertex, .capability-label")) return;
    pointer = { x: e.clientX, y: e.clientY, id: e.pointerId };
    svg.setPointerCapture(e.pointerId);
    auto = false;
    motion();
  });
  svg.addEventListener("pointermove", (e) => {
    if (!pointer) return;
    yaw += (e.clientX - pointer.x) * 0.007;
    pitch += (e.clientY - pointer.y) * 0.007;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    paint();
  });
  const end = () => {
    pointer = null;
  };
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);
  function animate(now: number) {
    if (auto && visible) {
      const dt = Math.min(now - (previous || now), 40);
      fourth = (fourth + dt * 0.00012) % (Math.PI * 2);
      slider.value = String(Math.round(fourth * 100));
      paint();
    }
    previous = now;
    frame = requestAnimationFrame(animate);
  }
  let scrollFrame = 0,
    copyTimer: ReturnType<typeof setTimeout> | undefined;
  const progress = $(".reading-progress span");
  const updateProgress = () => {
    scrollFrame = 0;
    const height = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${height > 0 ? Math.min(1, scrollY / height) : 0})`;
  };
  const onScroll = () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProgress);
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateProgress();
  const chapterObserver = new IntersectionObserver(
    (entries) => {
      const entered = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (!entered) return;
      for (const a of app.querySelectorAll<HTMLAnchorElement>(
        "[data-chapter]",
      )) {
        if (a.dataset.chapter === entered.target.id)
          a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      }
    },
    { rootMargin: "-15% 0px -55% 0px", threshold: 0 },
  );
  for (const id of ["hyperspace", "definition", "principles", "notes"])
    chapterObserver.observe($("#" + id));
  $("#copy-position").onclick = async () => {
    const url = new URL(location.href);
    url.searchParams.set("v", code(selected));
    url.searchParams.set("theme", theme);
    url.hash = "capabilities";
    const fallback = $("#share-fallback") as HTMLInputElement;
    try {
      await navigator.clipboard.writeText(url.href);
      $("#copy-status").textContent = t(
        "Position link copied.",
        "已复制当前位置链接。",
      );
      fallback.hidden = true;
    } catch {
      fallback.hidden = false;
      fallback.value = url.href;
      fallback.focus();
      fallback.select();
      $("#copy-status").textContent = t(
        "Select and copy the link below.",
        "请选中并复制下面的链接。",
      );
    }
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      $("#copy-status").textContent = "";
    }, 5000);
  };
  const onVisibility = () => {
    visible = !document.hidden;
    previous = 0;
  };
  document.addEventListener("visibilitychange", onVisibility);
  $("#capability-detail").addEventListener("toggle", () => {
    labels.forEach((label, i) =>
      label.setAttribute(
        "aria-expanded",
        String(
          i === selected &&
            ($("#capability-detail") as HTMLDetailsElement).open,
        ),
      ),
    );
  });
  if (/^[01]{4}$/.test(new URLSearchParams(location.search).get("v") || ""))
    ($("#capability-detail") as HTMLDetailsElement).open = true;
  update();
  paint();
  motion();
  requestAnimationFrame(() => {
    const id = location.hash.slice(1);
    if (
      [
        "concept",
        "hyperspace",
        "definition",
        "principles",
        "notes",
        "capabilities",
      ].includes(id)
    )
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "instant", block: "start" });
  });
  frame = requestAnimationFrame(animate);
  cancel = () => {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(scrollFrame);
    clearTimeout(copyTimer);
    chapterObserver.disconnect();
    document.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
// Migrate the previous Chinese fragment route to a language query before anchor navigation.
if (location.hash.startsWith("#zh")) {
  const u = new URL(location.href);
  u.searchParams.set("lang", "zh");
  u.hash = "concept";
  history.replaceState(null, "", u);
}
render();
