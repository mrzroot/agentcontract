// Faithful browser port of src/validator.mjs, src/fuzzer.mjs, and src/diff.mjs
// plus interactive Blueprint Optical Scanner and MRZ theme/lang controls.

const I18N = {
  en: {
    skip: "Skip to content",
    coordRight: "ZERO RUNTIME DEPS · NODE 18+ ESM · MIT",
    eyebrow: "AI & MCP TOOL SCHEMA CONTRACT GATE",
    heroTitle: "The Contract Drafting Table for AI Tool Schemas",
    heroLead: "LLM tool calls fail silently when schemas omit descriptions, leave additionalProperties open, accept unbounded strings, or ship breaking changes. agentcontract validates schemas, synthesizes adversarial boundary payloads, and blocks breaking v1→v2 diffs offline.",
    ctaLab: "Open Interactive Table",
    ctaRepo: "Source & Tests",
    scannerTitle: "BLUEPRINT OPTICAL SCANNER",
    scannerHint: "Click any stage to inspect",
    stageCheck: "1. Check",
    stageFuzz: "2. Fuzz",
    stageDiff: "3. Diff Gate",
    stageCaptions: [
      "Stage 1 (Check): inspects tool names, descriptions (<8 chars), open objects (additionalProperties !== false), and unbounded strings/arrays.",
      "Stage 2 (Fuzz): synthesizes path-traversal, SQLi, RTL-override (U+202E), oversized-string, negative-number, and missing-required payloads.",
      "Stage 3 (Diff Gate): compares v1 vs v2 contracts and exits 1 on TOOL_REMOVED, REQUIRED_ADDED, PARAM_REMOVED, or TYPE_CHANGED."
    ],
    pipeTitle: "Three Deterministic Verification Gates",
    pipeSub: "Every check runs offline in Node.js 18+ with zero dependencies and TypeScript declarations included.",
    p1Title: "Schema Contract Linter",
    p1Desc: "Normalizes OpenAI, MCP (inputSchema), and Anthropic (input_schema) definitions up to depth 12 and flags ambiguity before agents guess parameters.",
    p2Title: "Adversarial Boundary Fuzzer",
    p2Desc: "Generates valid baseline inputs alongside path-traversal, SQLi, bidi RTL override, 4096-char strings, 250-item arrays, and missing-required cases.",
    p3Title: "Breaking-Change Diff Gate",
    p3Desc: "Separates safe additive changes (TOOL_ADDED, OPTIONAL_ADDED) from breaking contract edits and returns CI exit code 1 when broken.",
    wbTitle: "Interactive Contract Workbench",
    wbBadge: "Browser port of validator.mjs, fuzzer.mjs & diff.mjs",
    modeCheck: "Check & Fuzz",
    modeDiff: "v1 → v2 Diff Gate",
    presetRisky: "Risky: delete_file",
    presetUnbounded: "Unbounded: transfer_funds",
    presetClean: "Hardened: search_docs",
    btnRunCheck: "Run Check & Fuzz",
    btnRunDiff: "Run Diff Gate",
    schemaLabel: "Tool Schema JSON (OpenAI / MCP / Anthropic)",
    outCheckLabel: "Findings & Synthesized Fuzz Probes",
    v1Label: "Contract v1 (Baseline)",
    v2Label: "Contract v2 (Proposed)",
    diffOutLabel: "Compatibility Verdict & Diff Findings",
    cliTitle: "CLI Commands & Programmatic ESM API",
    exitTitle: "Verified Exit Codes",
    thCode: "Code",
    thMeaning: "Meaning",
    exit0: "Clean contract / non-breaking diff / help or version",
    exit1: "Validation error (--strict: any finding) or breaking diff",
    exit2: "Missing/invalid JSON file, missing second diff file, or unknown command",
    noteHonesty: "Note: This browser workbench runs a faithful JS port of src/validator.mjs, src/fuzzer.mjs, and src/diff.mjs locally in your browser without file I/O.",
    footLeft: "agentcontract v1.0.0 · Built by Mohammadreza Zare (mrzroot)",
    footPortfolio: "MRZ Ecosystem",
    footRelease: "GitHub Repository",
    themeLabels: { dark: "Dark", light: "Light", system: "System" },
    errJson: "Invalid JSON: "
  },
  fa: {
    skip: "پرش به محتوا",
    coordRight: "بدون وابستگی خارجی · NODE 18+ ESM · MIT",
    eyebrow: "دروازهٔ قرارداد اسکیمای ابزارهای هوش مصنوعی و MCP",
    heroTitle: "میز نقشهٔ قرارداد برای اسکیمای ابزارهای ایجنت",
    heroLead: "فراخوانی ابزار توسط مدل‌های زبانی وقتی اسکیما توضیح ندارد، additionalProperties باز است، رشته‌ها بی‌محدودیت‌اند یا تغییر شکننده منتشر می‌شود بی‌صدا شکست می‌خورد. agentcontract اسکیماها را آفلاین اعتبارسنجی می‌کند، ورودی‌های فازی خصمانه می‌سازد و تغییرات شکنندهٔ v1→v2 را در CI متوقف می‌کند.",
    ctaLab: "ورود به میز تعاملی",
    ctaRepo: "کد منبع و آزمون‌ها",
    scannerTitle: "اسکنر نوری نقشهٔ قرارداد",
    scannerHint: "برای بررسی روی هر مرحله کلیک کنید",
    stageCheck: "۱. اعتبارسنجی",
    stageFuzz: "۲. فازینگ",
    stageDiff: "۳. دروازهٔ Diff",
    stageCaptions: [
      "مرحلهٔ ۱ (Check): نام ابزار، کوتاهی توضیح (<۸ نویسه)، آبجکت باز (additionalProperties !== false) و رشته‌ها/آرایه‌های بی‌سقف را بررسی می‌کند.",
      "مرحلهٔ ۲ (Fuzz): ورودی‌های path-traversal، تزریق SQL، کاراکتر مخفی RTL (U+202E)، رشتهٔ ۴۰۹۶ حرفی، عدد منفی و حذف فیلد اجباری را می‌سازد.",
      "مرحلهٔ ۳ (Diff Gate): قرارداد v1 و v2 را مقایسه می‌کند و در صورت TOOL_REMOVED، REQUIRED_ADDED، PARAM_REMOVED یا TYPE_CHANGED کد خروج ۱ می‌دهد."
    ],
    pipeTitle: "سه دروازهٔ قطعی راستی‌آزمایی",
    pipeSub: "تمام بررسی‌ها کاملاً آفلاین روی Node.js 18+ بدون هیچ وابستگی خارجی و همراه با تایپ‌های TypeScript اجرا می‌شوند.",
    p1Title: "لینتر قرارداد اسکیما",
    p1Desc: "تعریف‌های OpenAI، MCP ‏(inputSchema) و Anthropic ‏(input_schema) را تا عمق ۱۲ سطح نرمال‌سازی می‌کند و ابهام را پیش از حدس‌زدن مدل می‌گیرد.",
    p2Title: "فازیِر مرزی و خصمانه",
    p2Desc: "در کنار ورودی معتبر پایه، سناریوهای پیمایش مسیر، SQLi، تغییر جهت RTL، آرایهٔ ۲۵۰ عضوی و حذف فیلد اجباری را تولید می‌کند.",
    p3Title: "دروازهٔ تشخیص تغییرات شکننده",
    p3Desc: "تغییرات افزایشی امن (TOOL_ADDED، OPTIONAL_ADDED) را از تغییرات شکننده جدا می‌کند و هنگام شکست در CI کد ۱ برمی‌گرداند.",
    wbTitle: "میز کار تعاملی قرارداد",
    wbBadge: "پورت دقیق validator.mjs، fuzzer.mjs و diff.mjs در مرورگر",
    modeCheck: "بررسی و فازینگ",
    modeDiff: "مقایسهٔ v1 ← v2",
    presetRisky: "پرخطر: delete_file",
    presetUnbounded: "بی‌محدودیت: transfer_funds",
    presetClean: "سخت‌سازی‌شده: search_docs",
    btnRunCheck: "اجرای بررسی و فازینگ",
    btnRunDiff: "اجرای مقایسهٔ Diff",
    schemaLabel: "اسکیمای JSON ابزار (OpenAI / MCP / Anthropic)",
    outCheckLabel: "یافته‌ها و ورودی‌های فازی تولیدشده",
    v1Label: "قرارداد v1 (نسخهٔ پایه)",
    v2Label: "قرارداد v2 (نسخهٔ پیشنهادی)",
    diffOutLabel: "حکم سازگاری و تغییرات تشخیص‌داده‌شده",
    cliTitle: "دستورهای CLI و API ماژول ESM",
    exitTitle: "کدهای خروج تاییدشده",
    thCode: "کد",
    thMeaning: "معنی",
    exit0: "قرارداد سالم / تغییر غیرشکننده / خروجی راهنما یا نسخه",
    exit1: "خطای اعتبارسنجی (یا هر یافته با --strict) یا تغییر شکننده در diff",
    exit2: "فایل JSON نامعتبر یا مفقود، نبود فایل دوم در diff یا دستور ناشناخته",
    noteHonesty: "یادداشت: این میز کار پورت وفادار ماژول‌های src/validator.mjs، src/fuzzer.mjs و src/diff.mjs را به‌صورت محلی در مرورگر بدون دسترسی به دیسک اجرا می‌کند.",
    footLeft: "agentcontract v1.0.0 · ساختهٔ محمدرضا زارع (mrzroot)",
    footPortfolio: "اکوسیستم MRZ",
    footRelease: "مخزن گیت‌هاب",
    themeLabels: { dark: "تاریک", light: "روشن", system: "سیستم" },
    errJson: "خطا در JSON: "
  }
};

// --- Faithful port of src/validator.mjs ---
function normalizeTools(raw) {
  const list = Array.isArray(raw) ? raw : (raw && Array.isArray(raw.tools) ? raw.tools : [raw]);
  return list.filter(Boolean).map((entry) => {
    const fn = entry.function && typeof entry.function === "object" ? entry.function : entry;
    const params = fn.parameters || fn.inputSchema || fn.input_schema || {};
    return { name: String(fn.name || ""), description: fn.description, parameters: params };
  });
}

function walkSchema(toolName, node, path, findings, depth = 0) {
  if (!node || typeof node !== "object" || depth > 12) return;
  const t = node.type;
  if (!node.description && path !== "$") {
    findings.push({ tool: toolName, severity: "warn", code: "MISSING_PARAM_DESC", path, message: "Parameter lacks description; models guess semantics poorly." });
  }
  if (t === "object") {
    if (node.additionalProperties !== false) {
      findings.push({ tool: toolName, severity: "warn", code: "OPEN_OBJECT", path, message: "Set additionalProperties: false so agents cannot inject unvalidated keys." });
    }
    const props = node.properties || {};
    for (const k of Object.keys(props)) walkSchema(toolName, props[k], `${path}.${k}`, findings, depth + 1);
  } else if (t === "string") {
    if (node.maxLength == null && !node.enum && !node.pattern && !node.format) {
      findings.push({ tool: toolName, severity: "warn", code: "UNBOUNDED_STRING", path, message: "Unbounded string without maxLength, enum, format, or pattern." });
    }
  } else if (t === "array") {
    if (node.maxItems == null) {
      findings.push({ tool: toolName, severity: "warn", code: "UNBOUNDED_ARRAY", path, message: "Array has no maxItems bound; risk of oversized tool payloads." });
    }
    if (node.items) walkSchema(toolName, node.items, `${path}[]`, findings, depth + 1);
  }
}

function checkTools(raw) {
  const tools = normalizeTools(raw);
  const findings = [];
  const seen = new Set();
  for (const tool of tools) {
    if (!tool.name) {
      findings.push({ tool: "<unnamed>", severity: "error", code: "MISSING_NAME", message: "Tool definition is missing a valid name." });
      continue;
    }
    if (seen.has(tool.name)) {
      findings.push({ tool: tool.name, severity: "error", code: "DUPLICATE_NAME", message: `Duplicate tool name '${tool.name}'.` });
    }
    seen.add(tool.name);
    if (!tool.description || String(tool.description).trim().length < 8) {
      findings.push({ tool: tool.name, severity: "error", code: "WEAK_DESCRIPTION", message: "Tool description missing or too vague (<8 chars)." });
    }
    walkSchema(tool.name, tool.parameters, "$", findings);
  }
  return { ok: !findings.some((f) => f.severity === "error"), toolCount: tools.length, findings };
}

// --- Faithful port of src/fuzzer.mjs ---
const ADVERSARIAL_STRINGS = [
  ["empty-string", ""],
  ["path-traversal", "../../etc/passwd"],
  ["sqli-probe", "'; DROP TABLE users; --"],
  ["rtl-override", "safe_\u202eexe.txt"],
  ["oversized-string", "A".repeat(4096)],
];

function validDefault(schema) {
  if (!schema || typeof schema !== "object") return "sample";
  if (Array.isArray(schema.enum) && schema.enum.length) return schema.enum[0];
  switch (schema.type) {
    case "integer":
    case "number": return typeof schema.minimum === "number" ? schema.minimum : 1;
    case "boolean": return true;
    case "array": return [];
    case "object": {
      const o = {};
      for (const req of schema.required || []) o[req] = validDefault((schema.properties || {})[req]);
      return o;
    }
    default: return "ok";
  }
}

function fuzzTool(tool) {
  const schema = tool.parameters || tool.inputSchema || {};
  const props = schema.properties || {};
  const base = {};
  for (const key of Object.keys(props)) base[key] = validDefault(props[key]);
  const cases = [{ label: "baseline-valid", kind: "baseline", payload: base }];
  for (const key of Object.keys(props)) {
    const p = props[key] || {};
    if (p.type === "string" || !p.type) {
      for (const [label, val] of ADVERSARIAL_STRINGS) {
        const preview = typeof val === "string" && val.length > 48 ? val.slice(0, 24) + `...(${val.length} chars)` : val;
        cases.push({ label: `${key}:${label}`, kind: "adversarial", payload: { ...base, [key]: preview } });
      }
    } else if (p.type === "integer" || p.type === "number") {
      cases.push({ label: `${key}:negative`, kind: "boundary", payload: { ...base, [key]: -999999 } });
      cases.push({ label: `${key}:wrong-type`, kind: "type-mismatch", payload: { ...base, [key]: "NaN_text" } });
    } else if (p.type === "array") {
      cases.push({ label: `${key}:oversized-array`, kind: "boundary", payload: { ...base, [key]: `Array(250).fill("x")` } });
    }
  }
  if ((schema.required || []).length) {
    const dropped = { ...base };
    delete dropped[schema.required[0]];
    cases.push({ label: `missing-required:${schema.required[0]}`, kind: "required-omitted", payload: dropped });
  }
  return cases;
}

// --- Faithful port of src/diff.mjs ---
function diffContracts(oldRaw, newRaw) {
  const oldMap = new Map(normalizeTools(oldRaw).map((t) => [t.name, t]));
  const newMap = new Map(normalizeTools(newRaw).map((t) => [t.name, t]));
  const changes = [];
  for (const [name, oldTool] of oldMap) {
    const nu = newMap.get(name);
    if (!nu) {
      changes.push({ tool: name, breaking: true, kind: "TOOL_REMOVED", detail: `Tool '${name}' was removed.` });
      continue;
    }
    const oldReq = new Set(oldTool.parameters?.required || []);
    const newReq = new Set(nu.parameters?.required || []);
    for (const r of newReq) {
      if (!oldReq.has(r)) changes.push({ tool: name, breaking: true, kind: "REQUIRED_ADDED", detail: `New required field '${r}' added.` });
    }
    const oldProps = oldTool.parameters?.properties || {};
    const newProps = nu.parameters?.properties || {};
    for (const k of Object.keys(oldProps)) {
      if (!newProps[k]) changes.push({ tool: name, breaking: true, kind: "PARAM_REMOVED", detail: `Parameter '${k}' removed.` });
      else if (oldProps[k]?.type && newProps[k]?.type && oldProps[k].type !== newProps[k].type) {
        changes.push({ tool: name, breaking: true, kind: "TYPE_CHANGED", detail: `Parameter '${k}' changed type ${oldProps[k].type} -> ${newProps[k].type}.` });
      }
    }
    for (const k of Object.keys(newProps)) {
      if (!oldProps[k] && !newReq.has(k)) changes.push({ tool: name, breaking: false, kind: "OPTIONAL_ADDED", detail: `Optional parameter '${k}' added.` });
    }
  }
  for (const name of newMap.keys()) {
    if (!oldMap.has(name)) changes.push({ tool: name, breaking: false, kind: "TOOL_ADDED", detail: `Tool '${name}' added.` });
  }
  return { breaking: changes.some((c) => c.breaking), changes };
}

const PRESETS = {
  risky: [{
    name: "delete_file",
    description: "Delete",
    parameters: {
      type: "object",
      required: ["path"],
      properties: { path: { type: "string" } }
    }
  }],
  unbounded: [{
    type: "function",
    function: {
      name: "transfer_funds",
      description: "Transfer amount between workspace accounts",
      parameters: {
        type: "object",
        required: ["to_account", "amount"],
        properties: {
          to_account: { type: "string" },
          amount: { type: "number", description: "Amount in IRR" },
          tags: { type: "array", items: { type: "string" } }
        }
      }
    }
  }],
  clean: [{
    name: "search_docs",
    description: "Search indexed workspace documentation by query",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["query"],
      properties: {
        query: { type: "string", maxLength: 120, description: "Search query text" },
        limit: { type: "integer", minimum: 1, description: "Maximum results to return" }
      }
    }
  }]
};

const DIFF_V1 = [{
  name: "search_docs",
  description: "Search workspace documentation",
  parameters: {
    type: "object",
    additionalProperties: false,
    required: ["query"],
    properties: {
      query: { type: "string", maxLength: 120, description: "Search string" },
      limit: { type: "integer", description: "Result limit" }
    }
  }
}];

const DIFF_V2 = [{
  name: "search_docs",
  description: "Search workspace documentation",
  parameters: {
    type: "object",
    additionalProperties: false,
    required: ["query", "workspace_id"],
    properties: {
      query: { type: "string", maxLength: 120, description: "Search string" },
      limit: { type: "string", description: "Cursor token" },
      workspace_id: { type: "string", maxLength: 40, description: "Target workspace" }
    }
  }
}];

// --- Theme & Language Management ---
const mqDark = window.matchMedia("(prefers-color-scheme: dark)");
const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

function getLang() {
  return document.documentElement.lang === "fa" ? "fa" : "en";
}

function applyTheme(mode) {
  const valid = mode === "dark" || mode === "light" || mode === "system" ? mode : "system";
  try { localStorage.setItem("mrz-theme", valid); } catch {}
  const resolved = valid === "system" ? (mqDark.matches ? "dark" : "light") : valid;
  document.documentElement.dataset.theme = resolved;
  document.documentElement.dataset.themeMode = valid;
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.themeChoice === valid));
  });
}

function updateEcoLinks(lang) {
  document.querySelectorAll("a[data-eco]").forEach((a) => {
    const base = a.dataset.ecoBase || a.getAttribute("href").split("?")[0];
    a.dataset.ecoBase = base;
    a.setAttribute("href", `${base}?lang=${lang}`);
  });
}

function applyLang(lang) {
  const next = lang === "fa" ? "fa" : "en";
  try { localStorage.setItem("mrz-lang", next); } catch {}
  document.documentElement.lang = next;
  document.documentElement.dir = next === "fa" ? "rtl" : "ltr";
  const dict = I18N[next];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    const m = btn.dataset.themeChoice;
    btn.textContent = dict.themeLabels[m];
  });
  document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.langChoice === next));
  });
  updateEcoLinks(next);
  try {
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    history.replaceState(null, "", url.toString());
  } catch {}
  setScannerStage(activeStage);
}

// --- Blueprint Optical Scanner Animation ---
let activeStage = 0;
function setScannerStage(idx) {
  activeStage = Math.max(0, Math.min(2, idx));
  document.querySelectorAll("[data-stage]").forEach((b) => {
    b.setAttribute("aria-pressed", String(Number(b.dataset.stage) === activeStage));
  });
  const cap = document.getElementById("stageCaption");
  if (cap) cap.textContent = I18N[getLang()].stageCaptions[activeStage];
}

function initScanner() {
  const canvas = document.getElementById("scannerCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, t = 0, raf = 0, visible = true;

  const cssVar = (name, fb) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fb;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    w = Math.max(260, rect.width);
    h = 260;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function draw() {
    const accent = cssVar("--accent", "#1d4ed8");
    const ok = cssVar("--ok", "#047857");
    const warn = cssVar("--warn", "#b45309");
    const bad = cssVar("--bad", "#dc2626");
    const muted = cssVar("--muted", "#4b5565");
    const border = cssVar("--border-strong", "#9f947c");
    const surface = cssVar("--surface", "#fffdf7");

    ctx.clearRect(0, 0, w, h);

    // Subtle blueprint crosshairs
    ctx.strokeStyle = border;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 1;
    for (let x = 24; x < w; x += 48) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 24; y < h; y += 48) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const padX = 20;
    const gateW = (w - padX * 2 - 24) / 3;
    const labels = ["CHECK", "FUZZ", "DIFF GATE"];
    const sublabels = ["validator.mjs", "fuzzer.mjs", "diff.mjs"];
    const stamps = [
      { text: "OPEN_OBJECT", color: warn },
      { text: "RTL_OVERRIDE", color: accent },
      { text: "REQUIRED_ADDED", color: bad }
    ];

    for (let i = 0; i < 3; i++) {
      const gx = padX + i * (gateW + 12);
      const gy = 26;
      const gh = 196;
      const isActive = i === activeStage;

      ctx.fillStyle = surface;
      ctx.strokeStyle = isActive ? accent : border;
      ctx.lineWidth = isActive ? 2 : 1;
      ctx.beginPath();
      ctx.roundRect(gx, gy, gateW, gh, 8);
      ctx.fill();
      ctx.stroke();

      // Stage header
      ctx.fillStyle = isActive ? accent : muted;
      ctx.font = '700 11px "Source Code Pro", monospace';
      ctx.fillText(labels[i], gx + 10, gy + 22);
      ctx.fillStyle = muted;
      ctx.font = '400 10px "Source Code Pro", monospace';
      ctx.fillText(sublabels[i], gx + 10, gy + 37);

      // Schema spec bars inside gate
      for (let r = 0; r < 4; r++) {
        const ry = gy + 54 + r * 24;
        const bw = (gateW - 24) * (0.52 + ((r * 19 + i * 11) % 40) / 100);
        ctx.fillStyle = r === 1 && isActive ? stamps[i].color : border;
        ctx.globalAlpha = isActive ? 0.85 : 0.4;
        ctx.fillRect(gx + 10, ry, bw, 8);
      }
      ctx.globalAlpha = 1;

      // Optical scan beam
      if (isActive) {
        const beamY = gy + 48 + ((Math.sin(t * 0.05) + 1) * 0.5) * 106;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(gx + 6, beamY);
        ctx.lineTo(gx + gateW - 6, beamY);
        ctx.stroke();
      }

      // Verdict stamp pill
      ctx.fillStyle = stamps[i].color;
      ctx.globalAlpha = isActive ? 0.16 : 0.08;
      ctx.beginPath();
      ctx.roundRect(gx + 10, gy + gh - 34, gateW - 20, 22, 5);
      ctx.fill();
      ctx.globalAlpha = isActive ? 1 : 0.65;
      ctx.font = '700 10px "Source Code Pro", monospace';
      ctx.fillText(stamps[i].text, gx + 16, gy + gh - 19);
      ctx.globalAlpha = 1;
    }

    // Animated contract packet traversing gates
    const flowY = 238;
    ctx.strokeStyle = border;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padX + 12, flowY);
    ctx.lineTo(w - padX - 12, flowY);
    ctx.stroke();

    const progress = mqReduced.matches ? (activeStage + 0.5) / 3 : ((t * 0.006) % 1);
    const px = padX + 12 + progress * (w - padX * 2 - 24);
    ctx.fillStyle = activeStage === 2 ? bad : (activeStage === 0 ? ok : accent);
    ctx.beginPath();
    ctx.arc(px, flowY, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  function loop() {
    raf = 0;
    if (!visible || document.hidden || mqReduced.matches) return;
    t++;
    draw();
    raf = requestAnimationFrame(loop);
  }
  const start = () => { if (!raf) raf = requestAnimationFrame(loop); };

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const idx = Math.min(2, Math.max(0, Math.floor(relX * 3)));
    setScannerStage(idx);
    draw();
  });

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); }).observe(canvas);
  document.addEventListener("visibilitychange", start);
  mqReduced.addEventListener("change", () => { draw(); start(); });
  mqDark.addEventListener("change", () => { if (document.documentElement.dataset.themeMode === "system") applyTheme("system"); draw(); });
  resize();
  start();
}

// --- Workbench Rendering ---
function escHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function runCheckLab() {
  const input = document.getElementById("schemaIn");
  const out = document.getElementById("checkOut");
  const summary = document.getElementById("checkSummary");
  try {
    const parsed = JSON.parse(input.value);
    const res = checkTools(parsed);
    const tools = normalizeTools(parsed);
    const fuzzCases = tools.flatMap((t) => fuzzTool(t).map((c) => ({ tool: t.name || "<unnamed>", ...c })));
    const errCount = res.findings.filter((f) => f.severity === "error").length;
    const warnCount = res.findings.filter((f) => f.severity === "warn").length;

    summary.innerHTML =
      `<span class="stat-pill ${res.ok ? "ok" : "bad"}">exit ${res.ok ? 0 : 1} (--strict: ${res.findings.length ? 1 : 0})</span>` +
      `<span class="stat-pill">${res.toolCount} tool(s)</span>` +
      `<span class="stat-pill ${errCount ? "bad" : "ok"}">${errCount} error(s)</span>` +
      `<span class="stat-pill ${warnCount ? "warn" : "ok"}">${warnCount} warn(s)</span>` +
      `<span class="stat-pill">${fuzzCases.length} fuzz cases</span>`;

    const findingsHtml = res.findings.length
      ? res.findings.map((f) =>
          `<div class="finding-item ${f.severity}">` +
          `<div class="finding-code">[${f.severity.toUpperCase()}] ${escHtml(f.tool)}${f.path ? " " + escHtml(f.path) : ""} · ${escHtml(f.code)}</div>` +
          `<div class="finding-msg">${escHtml(f.message)}</div></div>`
        ).join("")
      : `<div class="finding-item safe"><div class="finding-code">CLEAN CONTRACT</div><div class="finding-msg">0 schema findings. Ready for strict CI gate.</div></div>`;

    out.innerHTML = findingsHtml +
      `<div style="margin-top:12px;font-family:var(--font-mono);font-size:0.75rem;color:var(--muted)">SYNTHESIZED ADVERSARIAL &amp; BOUNDARY PROBES (${fuzzCases.length})</div>` +
      `<pre class="mono" style="margin:6px 0 0;white-space:pre-wrap">${escHtml(JSON.stringify(fuzzCases.slice(0, 8), null, 2))}</pre>`;
  } catch (err) {
    summary.innerHTML = `<span class="stat-pill bad">exit 2 · JSON syntax error</span>`;
    out.textContent = I18N[getLang()].errJson + err.message;
  }
}

function runDiffLab() {
  const v1El = document.getElementById("v1In");
  const v2El = document.getElementById("v2In");
  const out = document.getElementById("diffOut");
  const summary = document.getElementById("diffSummary");
  try {
    const v1 = JSON.parse(v1El.value);
    const v2 = JSON.parse(v2El.value);
    const res = diffContracts(v1, v2);
    const brCount = res.changes.filter((c) => c.breaking).length;
    summary.innerHTML =
      `<span class="stat-pill ${res.breaking ? "bad" : "ok"}">exit ${res.breaking ? 1 : 0} (${res.breaking ? "BREAKING" : "COMPATIBLE"})</span>` +
      `<span class="stat-pill">${res.changes.length} change(s)</span>` +
      `<span class="stat-pill ${brCount ? "bad" : "ok"}">${brCount} breaking</span>`;

    out.innerHTML = res.changes.length
      ? res.changes.map((c) =>
          `<div class="finding-item ${c.breaking ? "breaking" : "safe"}">` +
          `<div class="finding-code">[${c.breaking ? "BREAKING" : "SAFE"}] ${escHtml(c.tool)} · ${escHtml(c.kind)}</div>` +
          `<div class="finding-msg">${escHtml(c.detail)}</div></div>`
        ).join("")
      : `<div class="finding-item safe"><div class="finding-code">NO CHANGES</div><div class="finding-msg">v1 and v2 tool contracts match.</div></div>`;
  } catch (err) {
    summary.innerHTML = `<span class="stat-pill bad">exit 2 · JSON syntax error</span>`;
    out.textContent = I18N[getLang()].errJson + err.message;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("schemaIn").value = JSON.stringify(PRESETS.risky, null, 2);
  document.getElementById("v1In").value = JSON.stringify(DIFF_V1, null, 2);
  document.getElementById("v2In").value = JSON.stringify(DIFF_V2, null, 2);

  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.themeChoice));
  });
  document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.langChoice));
  });
  document.querySelectorAll("[data-stage]").forEach((btn) => {
    btn.addEventListener("click", () => setScannerStage(Number(btn.dataset.stage)));
  });

  const tabCheck = document.getElementById("tabCheck");
  const tabDiff = document.getElementById("tabDiff");
  const panelCheck = document.getElementById("panelCheck");
  const panelDiff = document.getElementById("panelDiff");
  tabCheck.addEventListener("click", () => {
    tabCheck.setAttribute("aria-pressed", "true");
    tabDiff.setAttribute("aria-pressed", "false");
    panelCheck.classList.remove("hidden");
    panelDiff.classList.add("hidden");
  });
  tabDiff.addEventListener("click", () => {
    tabCheck.setAttribute("aria-pressed", "false");
    tabDiff.setAttribute("aria-pressed", "true");
    panelCheck.classList.add("hidden");
    panelDiff.classList.remove("hidden");
    runDiffLab();
  });

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("schemaIn").value = JSON.stringify(PRESETS[btn.dataset.preset], null, 2);
      runCheckLab();
    });
  });

  document.getElementById("runCheckBtn").addEventListener("click", runCheckLab);
  document.getElementById("runDiffBtn").addEventListener("click", runDiffLab);

  applyTheme(document.documentElement.dataset.themeMode || "system");
  applyLang(getLang());
  initScanner();
  runCheckLab();
  runDiffLab();
});
