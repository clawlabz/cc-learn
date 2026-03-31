# Claude Code Wiki - Deployment Guide

## Build Output

✅ Successfully built static site for Cloudflare Pages deployment

- Build command: `npm run build`
- Output directory: `out/`
- Output size: ~3.2MB
- Total pages: 18 HTML files (9 per language)

## Pages Generated

### English (/en)
- `/en/` - Home page
- `/en/architecture/` - Architecture & System Design
- `/en/tools/` - 39 Tools Reference
- `/en/commands/` - 101 CLI Commands
- `/en/services/` - 36 Service Modules
- `/en/security/` - Security Model & Permissions
- `/en/multi-agent/` - Multi-Agent System

### Chinese (/zh)
- `/zh/` - 首页
- `/zh/architecture/` - 架构和系统设计
- `/zh/tools/` - 39个工具参考
- `/zh/commands/` - 101个CLI命令
- `/zh/services/` - 36个服务模块
- `/zh/security/` - 安全模型和权限
- `/zh/multi-agent/` - 多智能体系统

## Cloudflare Pages Deployment

### Step 1: Upload to Cloudflare Pages
```bash
cd /Users/ludis/Desktop/work/claude-code-wiki
npm run build
# Deploy the 'out' directory to Cloudflare Pages
```

### Step 2: Configure Cloudflare Pages
- Build command: None (static files)
- Build output directory: `out/`
- Root directory: `/`

### Step 3: Environment Variables
No environment variables required - this is a static site.

## Design System

### Colors (Terminal Decoded)
- Background: `#0a0a0f`
- Surface: `#111118`
- Border: `#1e1e2e`
- Primary (Cyan): `#00d4ff`
- Secondary (Amber): `#f59e0b`
- Success (Green): `#10b981`

### Typography
- Display: Sora (Google Fonts)
- Body: DM Sans (Google Fonts)
- Code: JetBrains Mono (Google Fonts)

### Features
- Fully responsive (mobile-first)
- Dark theme with subtle grid texture
- Glassmorphism navbar
- Animated components (Framer Motion)
- Code syntax highlighting (Shiki)
- Bilingual support (EN/ZH)

## Performance Characteristics

- Static HTML files (no runtime rendering)
- CSS-in-JS via Tailwind
- Optimized JavaScript chunks
- Google Fonts loaded via @import
- No external API calls
- Ready for CDN delivery

## Content Structure

### i18n Configuration
- Located in: `i18n/routing.ts`, `i18n/request.ts`
- Messages: `messages/en.json`, `messages/zh.json`
- ~500 translation keys total
- Covers all UI text, navigation, and page content

### Component Architecture
- UI components: Badge, Card, CodeBlock
- Layout: Navbar, Footer
- Sections: Hero, Stats, FeatureGrid, ArchitecturePreview
- Pages: Home, Architecture, Tools, Commands, Services, Security, MultiAgent

## Local Development

```bash
npm run dev
# Opens http://localhost:3000

# Visit pages at:
# http://localhost:3000/en/
# http://localhost:3000/zh/
```

## Build Verification

```bash
npm run build
# Output: ✓ All 18 pages generated successfully
# Size: ~3.2MB (includes assets and scripts)
```

## Next Steps

1. Push to GitHub (if not already done)
2. Connect Cloudflare Pages to your repository
3. Cloudflare will automatically deploy on commits to main
4. Domain setup via Cloudflare dashboard

---

Built with Next.js 16.2.1, Tailwind CSS 4, and next-intl for i18n.
Ready for Cloudflare Pages deployment.
