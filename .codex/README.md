# Codex MCP Setup

This repository includes an example Context7 MCP config in
[`context7.example.toml`](./context7.example.toml).

Codex currently reads MCP settings from the global file:

`C:\Users\{username}\.codex\config.toml`

To enable Context7 for work on this project, copy the `mcp_servers.context7`
block from the example file into your global Codex config and replace
`YOUR_API_KEY` with your real Context7 API key.

Why this is not auto-enabled from the repo:

- the active Codex config on this machine is global, not project-local
- keeping the API key outside the repository avoids committing secrets
