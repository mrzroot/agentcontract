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

export function fuzzTool(tool) {
  const schema = tool.parameters || tool.inputSchema || {};
  const props = schema.properties || {};
  const base = {};
  for (const key of Object.keys(props)) base[key] = validDefault(props[key]);
  const cases = [{ label: "baseline-valid", kind: "baseline", payload: base }];
  for (const key of Object.keys(props)) {
    const p = props[key] || {};
    if (p.type === "string" || !p.type) {
      for (const [label, val] of ADVERSARIAL_STRINGS) {
        cases.push({ label: `${key}:${label}`, kind: "adversarial", payload: { ...base, [key]: val } });
      }
    } else if (p.type === "integer" || p.type === "number") {
      cases.push({ label: `${key}:negative`, kind: "boundary", payload: { ...base, [key]: -999999 } });
      cases.push({ label: `${key}:wrong-type`, kind: "type-mismatch", payload: { ...base, [key]: "NaN_text" } });
    } else if (p.type === "array") {
      cases.push({ label: `${key}:oversized-array`, kind: "boundary", payload: { ...base, [key]: Array(250).fill("x") } });
    }
  }
  if ((schema.required || []).length) {
    const dropped = { ...base };
    delete dropped[schema.required[0]];
    cases.push({ label: `missing-required:${schema.required[0]}`, kind: "required-omitted", payload: dropped });
  }
  return cases;
}
