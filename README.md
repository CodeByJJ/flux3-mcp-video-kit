# flux3-mcp-video-kit

Zero-dependency Node.js ESM shot-sheet validator, Streamable HTTP MCP client (`https://www.kavel.ai/api/mcp`), `server.json` MCP descriptor, Agent Skill (`SKILL.md`), and interactive browser timeline builder for [FLUX 3](https://www.kavel.ai/video/flux-3) 20-second clips with synchronized dialogue and sound.

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card.

- Interactive browser timeline builder (GitHub Pages): https://codebyjj.github.io/flux3-mcp-video-kit/
- Run [FLUX 3](https://www.kavel.ai/video/flux-3) online (720p / 1080p clips up to 20 seconds with dialogue and sound, no local GPU required): https://www.kavel.ai/video/flux-3
- Hosted Streamable HTTP MCP endpoint: https://www.kavel.ai/api/mcp
- Machine-readable site index: https://www.kavel.ai/llms.txt

## What this kit includes

1. **Non-overlapping 20-second beat-sheet validator (`src/index.mjs`)**: enforces monotonic shot timestamps up to the 20s ceiling, validates 720p / 1080p and aspect ratios (`16:9`, `9:16`, `1:1`, `4:3`), and compiles single-pass prompts with camera direction, dialogue, and sound cues for [FLUX 3](https://www.kavel.ai/video/flux-3).
2. **Streamable HTTP MCP client (`src/mcp-client.mjs`)**: zero-dependency JSON-RPC 2.0 helper targeting `https://www.kavel.ai/api/mcp` (`find_kavel_tool`, `generate_kavel_image`, `check_kavel_generation`, `get_kavel_balance`).
3. **`server.json` & `SKILL.md`**: standard MCP server metadata and Agent Skill definition ready for Claude Code, Cursor, or custom agent runtimes.
4. **Interactive HTML5 timeline studio (`index.html`)**: edit 3-beat dialogue & SFX timelines visually and export both the compiled prompt and MCP JSON-RPC envelope.

## Quick start

```bash
node src/cli.mjs --title "Harbor Fog Departure" --resolution 1080p --aspect 16:9 --duration 15
npm test
```

## Related links

- Homepage: https://www.kavel.ai/
- Video tools hub: https://www.kavel.ai/video
- Sublime public library: https://sublime.app/kavel
- Upstream forge profile: https://upstream.codes/kavelstudio
- Mininote notespace: https://kavelstudio.mininote.ink/
- Snips.sh tribute workflow note: https://snips.sh/f/j40JgqYgig/n/happy-heavenly-birthday-brother
- AIPM skill listing: https://www.aipm-registry.com/skills/kavel/kavel-studio/1.0.0

## License

MIT
