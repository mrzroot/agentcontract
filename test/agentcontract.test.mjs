import test from "node:test";
import assert from "node:assert/strict";
import { checkTools, fuzzTool, diffContracts } from "../src/index.mjs";

const V1 = [{
  name: "read_invoice",
  description: "Read a customer invoice record by id.",
  parameters: {
    type: "object",
    additionalProperties: false,
    required: ["invoice_id"],
    properties: {
      invoice_id: { type: "string", maxLength: 64, description: "Invoice identifier" },
      limit: { type: "integer", description: "Max items" },
    },
  },
}];

test("checkTools flags weak description and unbounded fields", () => {
  const bad = checkTools([{ name: "x", description: "short", parameters: { type: "object", properties: { q: { type: "string" } } } }]);
  assert.equal(bad.ok, false);
  assert.ok(bad.findings.some((f) => f.code === "WEAK_DESCRIPTION"));
  assert.ok(bad.findings.some((f) => f.code === "UNBOUNDED_STRING"));
  assert.ok(checkTools(V1).ok);
});

test("fuzzTool emits adversarial & boundary cases and diffContracts catches breaking edits", () => {
  const cases = fuzzTool(V1[0]);
  assert.ok(cases.some((c) => c.label.includes("path-traversal")));
  assert.ok(cases.some((c) => c.kind === "required-omitted"));

  const V2 = [{ ...V1[0], parameters: { ...V1[0].parameters, required: ["invoice_id", "limit"] } }];
  const d = diffContracts(V1, V2);
  assert.equal(d.breaking, true);
  assert.equal(d.changes[0].kind, "REQUIRED_ADDED");
});
