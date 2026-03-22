# Claude Code Plugins Showcase

Interactive demo project showcasing all 18 installed Claude Code plugins — a visual catalog, sample files, and a quick-reference cheat sheet.

## Quick Start

```bash
# Open the interactive showcase in your browser
npm start

# Or use a live-reload dev server
npm run dev
```

## What's Inside

### Interactive Showcase (`src/index.html`)

A single-page app that catalogs every plugin with:
- Category filtering (Workflow, Quality, Development, Analysis, Output)
- Search across plugin names, capabilities, and commands
- Grid/list view toggle
- Click-to-expand detail modals
- Copy slash commands to clipboard

### Demo Files (`demos/`)

Intentionally flawed and example code that exercises specific plugins:

| File | Plugin | What it demonstrates |
|------|--------|---------------------|
| `demos/buggy-code/auth-service.ts` | code-review | SQL injection, race conditions, hardcoded secrets |
| `demos/buggy-code/data-processor.ts` | pr-review-toolkit | Silent failures, swallowed errors, missing checks |
| `demos/buggy-code/over-engineered.ts` | code-simplifier | Deep nesting, premature abstraction, clever ternaries |
| `demos/buggy-code/vulnerable-endpoint.ts` | security-guidance | Command injection, XSS, path traversal |
| `demos/sample-plugin/plugin.json` | plugin-dev | Example plugin manifest structure |
| `demos/sample-plugin/agent-example.ts` | agent-sdk-dev | Claude Agent SDK agentic loop pattern |
| `demos/sample-mcp/weather-server.ts` | mcp-server-dev | MCP server with tools and resources |

### Cheat Sheet (`CHEATSHEET.md`)

Quick-reference tables for all:
- 16 slash commands
- 15 skills (auto-triggered by context)
- 19 agents
- 5 hook systems

## Installed Plugins

| Category | Plugins |
|----------|---------|
| **Workflow** | commit-commands, ralph-loop |
| **Quality** | code-review, pr-review-toolkit, code-simplifier, security-guidance |
| **Development** | feature-dev, frontend-design, agent-sdk-dev, mcp-server-dev, plugin-dev, skill-creator |
| **Analysis** | claude-code-setup, claude-md-management, hookify |
| **Output** | explanatory-output-style, learning-output-style, playground |

## License

MIT
