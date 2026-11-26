# agentcontract

> **Contract validator, adversarial boundary fuzzer, and breaking-change diff gate for AI agent & MCP tool schemas.**

LLM tool calls fail silently when tool schemas lack descriptions, omit `additionalProperties: false`, accept unbounded strings/arrays, or ship breaking parameter changes. `agentcontract` validates OpenAI/MCP/Anthropic tool schemas offline, synthesizes deterministic adversarial & boundary test inputs, and fails CI on breaking schema diffs.

## Install & Usage

```bash
npm i -g github:mrzroot/agentcontract
agentcontract check tools.json --strict --json
agentcontract fuzz tools.json --json
agentcontract diff v1_tools.json v2_tools.json --json
```

- **Zero runtime dependencies** (Node.js 18+ ESM + `.d.ts` included)
- **Live Demo:** https://mrzroot.github.io/agentcontract/
- **License:** MIT
