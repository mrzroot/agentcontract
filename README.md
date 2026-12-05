<p align="center"><a href="https://mrzroot.github.io/showcase/agentcontract/"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/mrz-banner-dark.svg"><img src=".github/assets/mrz-banner-light.svg" alt="agentcontract (ایجنت‌کانترکت): Agent tool-schema contracts" width="100%"></picture></a></p>

<p align="center">
  <a href="https://github.com/mrzroot/agentcontract/releases"><img alt="Latest release" src="https://img.shields.io/github/v/release/mrzroot/agentcontract?style=flat-square"></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/github/license/mrzroot/agentcontract?style=flat-square"></a>
  <img alt="Node 18+ ESM" src="https://img.shields.io/badge/node-18%2B%20ESM-3178c6?style=flat-square">
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-none-brightgreen?style=flat-square">
  <a href="https://github.com/mrzroot/agentcontract/commits"><img alt="Last commit" src="https://img.shields.io/github/last-commit/mrzroot/agentcontract?style=flat-square"></a>
</p>

<p align="center"><a href="https://mrzroot.github.io/agentcontract/">Website</a> · <a href="README.fa.md">فارسی</a> · <a href="CHANGELOG.md">Changelog</a> · <a href="LICENSE">License</a></p>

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
