export interface Finding { tool: string; severity: "error" | "warn"; code: string; message: string; path?: string; }
export function normalizeTools(raw: unknown): Array<{ name: string; description?: string; parameters: Record<string, any> }>;
export function checkTools(raw: unknown): { ok: boolean; toolCount: number; findings: Finding[] };
export function fuzzTool(tool: { name: string; parameters?: Record<string, any> }): Array<{ label: string; kind: string; payload: Record<string, unknown> }>;
export function diffContracts(oldRaw: unknown, newRaw: unknown): { breaking: boolean; changes: Array<{ tool: string; breaking: boolean; kind: string; detail: string }> };
