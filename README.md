# cc-learn

> Interactive technical documentation for Claude Code CLI — built from source analysis of `@anthropic-ai/claude-code` v2.1.88.

[![site](https://img.shields.io/badge/site-cc.clawlabz.xyz-blue)](https://cc.clawlabz.xyz)
[![source](https://img.shields.io/badge/source-clawlabz%2Fcc--src-green)](https://github.com/clawlabz/cc-src)

**Live site:** [cc.clawlabz.xyz](https://cc.clawlabz.xyz)

## What's Inside

A fully static, multi-language (EN/ZH) documentation site covering Claude Code CLI internals:

| Page | Content |
|------|---------|
| Architecture | 4-layer system design, bootstrap flow, key files |
| Tools | All 39 built-in tools with descriptions |
| Commands | 101 slash commands, searchable |
| Services | 36 services — API, MCP, OAuth, LSP, analytics |
| Security | 3-layer permission model, bash validation, sandbox modes |
| Multi-Agent | Coordinator pattern, concurrency, skills system |

## Tech Stack

- **Next.js 16** — static export (`output: 'export'`)
- **next-intl v4** — EN/ZH i18n with `[locale]` route segments
- **Tailwind CSS v4** — "Terminal Decoded" dark theme
- **Framer Motion** — page animations
- **Cloudflare Pages** — hosting

## Development

```bash
npm install
npm run dev      # localhost:3000
npm run build    # generates out/
```

## Related

- [clawlabz/cc-src](https://github.com/clawlabz/cc-src) — Restored TypeScript source (the data behind this site)

---

*For educational use only. Not affiliated with Anthropic.*
