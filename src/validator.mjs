export function normalizeTools(raw) {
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

export function checkTools(raw) {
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
