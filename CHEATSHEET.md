# Claude Code Plugins — Cheat Sheet

Quick reference for all slash commands, skills, and agents across 18 installed plugins.

---

## Slash Commands (type these in Claude Code)

| Command | Plugin | What it does |
|---------|--------|-------------|
| `/commit` | commit-commands | Create a well-formatted git commit |
| `/commit-push-pr` | commit-commands | Branch + commit + push + open PR in one step |
| `/clean-gone` | commit-commands | Remove local branches deleted on remote |
| `/ralph-loop` | ralph-loop | Start iterative loop until task completes |
| `/cancel-ralph` | ralph-loop | Stop an active Ralph Loop |
| `/code-review` | code-review | Review a PR with 5 parallel agents |
| `/review-pr` | pr-review-toolkit | Deep PR review with 6 specialized agents |
| `/simplify` | code-simplifier | Simplify recently changed code |
| `/feature-dev` | feature-dev | Guided 4-phase feature development |
| `/new-sdk-app` | agent-sdk-dev | Scaffold a new Agent SDK application |
| `/create-plugin` | plugin-dev | Guided end-to-end plugin creation |
| `/revise-claude-md` | claude-md-management | Update CLAUDE.md with improvements |
| `/hookify` | hookify | Create hooks from conversation analysis |
| `/hookify list` | hookify | List all configured hookify rules |
| `/hookify configure` | hookify | Enable/disable hookify rules |
| `/playground` | playground | Create an interactive HTML playground |

---

## Skills (triggered automatically by context)

| Skill | Plugin | Triggered when you... |
|-------|--------|-----------------------|
| `frontend-design` | frontend-design | Ask to build web UI/components |
| `build-mcp-server` | mcp-server-dev | Ask to build an MCP server |
| `build-mcp-app` | mcp-server-dev | Ask to add UI widgets to MCP tools |
| `build-mcpb` | mcp-server-dev | Ask to bundle/package an MCP server |
| `claude-automation-recommender` | claude-code-setup | Ask for Claude Code setup advice |
| `claude-md-improver` | claude-md-management | Ask to audit/improve CLAUDE.md |
| `skill-creator` | skill-creator | Ask to create or improve a skill |
| `playground` | playground | Ask to create an interactive playground |
| `command-development` | plugin-dev | Ask about writing slash commands |
| `skill-development` | plugin-dev | Ask about writing skills |
| `hook-development` | plugin-dev | Ask about writing hooks |
| `agent-development` | plugin-dev | Ask about writing agents |
| `plugin-structure` | plugin-dev | Ask about plugin architecture |
| `mcp-integration` | plugin-dev | Ask about MCP in plugins |
| `plugin-settings` | plugin-dev | Ask about plugin configuration |

---

## Agents (run automatically or via plugins)

| Agent | Plugin | Purpose |
|-------|--------|---------|
| `code-explorer` | feature-dev | Maps codebase architecture and patterns |
| `code-architect` | feature-dev | Designs feature implementation approaches |
| `code-reviewer` | feature-dev | Reviews feature implementations |
| `code-reviewer` | pr-review-toolkit | General code quality review |
| `silent-failure-hunter` | pr-review-toolkit | Finds swallowed errors and silent failures |
| `code-simplifier` | pr-review-toolkit | Simplifies code post-review |
| `comment-analyzer` | pr-review-toolkit | Verifies comment accuracy |
| `pr-test-analyzer` | pr-review-toolkit | Analyzes test coverage gaps |
| `type-design-analyzer` | pr-review-toolkit | Scores type design quality |
| `code-simplifier` | code-simplifier | Autonomous code simplification |
| `agent-sdk-verifier-ts` | agent-sdk-dev | Validates TypeScript SDK apps |
| `agent-sdk-verifier-py` | agent-sdk-dev | Validates Python SDK apps |
| `conversation-analyzer` | hookify | Finds behaviors to prevent |
| `agent-creator` | plugin-dev | Creates agents for plugins |
| `skill-reviewer` | plugin-dev | Reviews skill quality |
| `plugin-validator` | plugin-dev | Validates plugin structure |
| `analyzer` | skill-creator | Analyzes skill performance |
| `comparator` | skill-creator | Compares skill versions |
| `grader` | skill-creator | Grades skill quality |

---

## Hooks (fire automatically)

| Hook | Plugin | Triggers on |
|------|--------|-------------|
| Security warnings | security-guidance | File edits (detects injection, XSS, etc.) |
| Explanatory mode | explanatory-output-style | Session start (adds Insight blocks) |
| Learning mode | learning-output-style | Session start (requests user code contributions) |
| Loop enforcement | ralph-loop | Stop event (continues loop if not done) |
| Hook validation | hookify | Tool use (enforces hookify rules) |

---

## Plugin Categories at a Glance

```
WORKFLOW          QUALITY              DEVELOPMENT
  commit-commands   code-review          feature-dev
  ralph-loop        pr-review-toolkit    frontend-design
                    code-simplifier      agent-sdk-dev
                    security-guidance    mcp-server-dev
                                         plugin-dev
ANALYSIS          OUTPUT STYLES          skill-creator
  claude-code-setup explanatory-output
  claude-md-mgmt    learning-output
  hookify           playground
```

---

## Demo Files in This Project

| File | Demonstrates |
|------|-------------|
| `demos/buggy-code/auth-service.ts` | Bugs for code-review (SQL injection, race conditions, hardcoded secrets) |
| `demos/buggy-code/data-processor.ts` | Silent failures for pr-review-toolkit (swallowed errors, missing checks) |
| `demos/buggy-code/over-engineered.ts` | Over-engineering for code-simplifier (deep nesting, premature abstraction) |
| `demos/buggy-code/vulnerable-endpoint.ts` | OWASP vulnerabilities for security-guidance (command injection, XSS, path traversal) |
| `demos/sample-plugin/plugin.json` | Plugin structure for plugin-dev |
| `demos/sample-plugin/agent-example.ts` | Agent SDK app for agent-sdk-dev |
| `demos/sample-mcp/weather-server.ts` | MCP server for mcp-server-dev |
| `CLAUDE.md` | Project memory for claude-md-management |

---

*Generated for the Claude Code Plugins Showcase project*
