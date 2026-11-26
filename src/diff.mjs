import { normalizeTools } from "./validator.mjs";

export function diffContracts(oldRaw, newRaw) {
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
