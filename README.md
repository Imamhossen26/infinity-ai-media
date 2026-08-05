# Infinity AI Media — Website

Production-ready marketing website for Infinity AI Media, built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Built from the Infinity AI Media Enterprise Operating System v2.0 and Master Blueprint v1.0 (Volumes 1–4).

This README is the fastest path to running the site locally and deploying it. For deeper detail see `/docs`.

## What's included

- 30 routes: homepage, 6 service pages, work, about, team, process, insights (3 original articles), contact, book-a-call, start-a-project, AI Growth Diagnostic (6-step form), FAQ, Responsible AI, Security, legal pages, sitemap, 404.
- Working forms with server-side validation (Zod), rate limiting, honeypot spam protection, and a safe email adapter that logs submissions in development and sends via Resend's HTTP API in production once `RESEND_API_KEY` is set — no submission is ever silently lost.
- SEO: per-page metadata, JSON-LD (Organization, WebSite, Service, Article, FAQPage, Breadcrumb), `sitemap.xml`, `robots.txt`, and a dynamic Open Graph image.
- Accessibility: semantic HTML, skip link, keyboard-accessible nav with focus trapping, visible focus states, `prefers-reduced-motion` support.
- Self-hosted fonts (Space Grotesk, Inter, JetBrains Mono via `@fontsource`) — no runtime dependency on Google Fonts.
- Honest content: no fabricated case studies, testimonials, team bios, or prices. See "Content that's intentionally missing" below.

## Quickstart

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build       # production build
npm run start        # serve the production build locally
npm run lint          # ESLint (also runs during build)
npm run typecheck  # TypeScript, no emit
```

Node 18.18+ or Node 20+ recommended (built and verified on Node 22).

## Environment variables

Copy `.env.example` to `.env.local` for development. Nothing is required to run the site locally — forms work out of the box using the safe development adapter (submissions are validated and logged to the server console instead of emailed). See `docs/environment-variables.md`.

## Deploying

See `docs/deployment.md` for full step-by-step instructions covering:

- Deploying to **Vercel** (recommended, zero-config for Next.js)
- Deploying to **Cloudflare Pages** (via `@cloudflare/next-on-pages`)
- Connecting a domain purchased on **Hostinger** to either host
- Post-deploy smoke-test checklist and rollback

## Content that's intentionally missing

Per the approved content rules (never fabricate proof, team members, prices, or certifications), the following are shipped as empty-but-fully-built states rather than placeholder fiction:

- **Case studies** (`content/caseStudies.ts`) — empty. The Work page shows an honest "verified case studies are being prepared" state. Add a real, approved case study to this file and it will appear automatically.
- **Team profiles** (`content/team.ts`) — empty. The Team page explains this openly. Add an approved member (`approvalStatus: "published"`) and their page is generated automatically.
- **Founder bio** — the About page has a clearly labeled pending state instead of an invented story.
- **Pricing** — no numeric prices are published anywhere, per the approved pricing philosophy (discovery-led, not list pricing). A `/pricing` route was intentionally not built for this release, per the blueprint's route-approval rules.
- **Company facts** — contact email, response-time SLA, and service region in `content/siteConfig.ts` are clearly marked `EDITABLE` placeholders. Replace with your real, approved details before launch.
- **Legal pages** (Privacy, Terms, Cookies) — professional drafts covering the required scope, explicitly marked as pending qualified legal counsel review before handling real customer data.

## Project structure

```
app/                  Routes (App Router)
components/            layout/ ui/ sections/ forms/ visuals/ legal/
content/                 Typed local content — the current "CMS" (see docs/content-model.md)
lib/                       validation, email adapter, rate limiting, SEO helpers, analytics catalog
types/                   Shared content types
docs/                    Architecture, deployment, security, accessibility, decisions
```

## Design system

Dark, "Infinite Signal" visual identity — deep navy canvas, controlled blue/violet/cyan accents, emerald reserved for success states, Space Grotesk display type, Inter body type. Full token reference in `docs/design-system.md` and `tailwind.config.ts`.
