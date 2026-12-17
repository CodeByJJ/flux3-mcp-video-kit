---
name: flux3-mcp-video-kit
description: Validate non-overlapping 20-second dialogue and sound shot sheets and call Kavel's Streamable HTTP MCP server for FLUX 3 video generation workflows.
license: MIT
homepage: https://codebyjj.github.io/flux3-mcp-video-kit/
---

# FLUX 3 MCP Video Kit Skill

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card.

## When to use

Use this skill when building a timed shot sheet (up to 20 seconds at 720p or 1080p) with synchronized dialogue and sound cues for [FLUX 3](https://www.kavel.ai/video/flux-3), or when generating Streamable HTTP JSON-RPC calls to `https://www.kavel.ai/api/mcp`.

## Commands

```bash
node src/cli.mjs --title "Night Train Platform" --resolution 1080p --aspect 16:9 --duration 20
node --test test/*.test.mjs
```

## Hosted MCP tools (`https://www.kavel.ai/api/mcp`)

- `find_kavel_tool`
- `generate_kavel_image`
- `check_kavel_generation`
- `get_kavel_balance`

## Reference URLs

- Tool page: https://www.kavel.ai/video/flux-3
- Homepage: https://www.kavel.ai/
- Machine-readable guide: https://www.kavel.ai/llms.txt
