# Claude Code Plugins Showcase

## Project Overview
Interactive demo project showcasing all 18 installed Claude Code plugins with sample files, a visual catalog, and a cheat sheet.

## Commands
- `npm start` — Opens the showcase HTML page in your browser
- `npm run dev` — Starts a live-reload dev server

## Project Structure
```
src/index.html          — Interactive plugin catalog (main showcase)
demos/buggy-code/       — Intentionally flawed code for quality plugins
demos/sample-plugin/    — Example plugin structure for plugin-dev
demos/sample-mcp/       — Example MCP server for mcp-server-dev
CHEATSHEET.md           — Quick-reference for all commands/skills/agents
```

## Conventions
- Demo files include header comments explaining which plugin(s) they exercise
- Each demo is self-contained — no build step required
- The showcase page is a single HTML file with no dependencies
