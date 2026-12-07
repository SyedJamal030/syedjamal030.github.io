# Syed Muhammad Jamal Waheed — Senior Software Engineer Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live-syedjamal030.github.io-b6f23a?style=flat-square)](https://syedjamal030.github.io/)
[![Built with Astro](https://img.shields.io/badge/Built%20with-Astro-ff5d01?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](#license)
[![Open to Work](https://img.shields.io/badge/Open%20to-Senior%20Software%20Engineer%20Roles-success?style=flat-square)](#hire-me)

**Hi, I'm a Senior Software Engineer with 5+ years of experience architecting production full-stack web applications, AI-powered SaaS products, and edge backends in TypeScript, React, Next.js, PostgreSQL, and Cloudflare Workers.** This repository is the source code of my personal portfolio: a fast, accessible, static Astro site featuring technical case studies, engineering capabilities, and contact details.

**👉 Live site: [syedjamal030.github.io](https://syedjamal030.github.io/)**

---

## Hire Me

I'm currently **open to Senior Software Engineer (Full-Stack & AI Applications) roles** (remote full-time) and selective product engineering contracts.

If your team needs an engineer who can own features end-to-end—from relational database schemas, RBAC auth, and rate-limited edge APIs down to modular React/Next.js interfaces—let's connect.

- 💼 LinkedIn: [linkedin.com/in/syed-jamal-waheed](https://linkedin.com/in/syed-jamal-waheed)
- ✉️ Email: [syed.jamal.waheed@gmail.com](mailto:syed.jamal.waheed@gmail.com)
- 🌐 Portfolio: [syedjamal030.github.io](https://syedjamal030.github.io/)

---

## About Me

I am a full-stack software engineer specializing in modern web architecture, AI product integrations, and zero-downtime legacy migrations.

Over the past 5+ years across remote US startups, enterprise SaaS platforms, and custom business systems, I’ve focused on keeping architectures clean, dependencies lean, and shipping velocity high. My background in UI/UX design and technical writing also bridges the gap between product specs, engineering teams, and end-user experience.

---

## Skills & Expertise

| Area                          | Technologies                                                                                                                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Core Stack & Languages**    | TypeScript, JavaScript (ES6+), SQL (PostgreSQL), React, Next.js, Astro                                                                                                               |
| **Backend, Edge & Databases** | Node.js, Cloudflare Workers, PostgreSQL (Supabase + RLS), Firebase (Auth, Firestore, Functions), REST APIs, GraphQL, RBAC                                                            |
| **AI & Client-Side Compute**  | LLM Integration (Google Gemini, OpenAI), Grounded Prompt Pipelines, Rate-Limiting Middleware, FFmpeg WebAssembly, Web Workers                                                        |
| **Payments & Commerce**       | Stripe Checkout & Webhooks, Shopify GraphQL APIs & App Architecture                                                                                                                  |
| **UI Systems & Tooling**      | Tailwind CSS, shadcn/ui, Material UI (MUI), Chakra UI, Bootstrap, DaisyUI, Fluent-UI, Shopify Polaris, Tokenized Design Systems, WCAG Accessibility, Electron.js, Git/GitHub Actions |

**Engineering philosophy:** pragmatic execution, clean separation of concerns, strict TypeScript data contracts, minimal third-party bloat, and solving the core workflow bottleneck with the simplest reliable architecture.

> I take **end-to-end product ownership**, from designing PostgreSQL/Firestore schemas and serverless edge middleware to building fast, accessible interfaces that scale in production.

---

## Capabilities

- **Full-Stack Web & SaaS Engineering**: End-to-end applications, multi-tenant portals, and internal business systems built with TypeScript, React, Next.js, PostgreSQL, and Firebase.
- **AI Application & Edge Architecture**: Production LLM integrations, grounded prompt pipelines, real-time telemetry dashboards, and rate-limited APIs on Cloudflare Workers.
- **Legacy Modernization & Performance**: Zero-downtime migrations from legacy platforms (Oracle APEX, Framer, monolithic SPAs) to modern, high-speed edge architectures.
- **Technical Leadership & Design Systems**: Modular architecture planning, tokenized UI libraries, and cross-functional delivery across backend, DevOps, and product teams.

---

## Featured Projects

Detailed architecture breakdowns and case studies live on the portfolio's [Work page](https://syedjamal030.github.io/work/).

| Project                               | What it is                                                                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **InstantCVFit**                      | Full-stack AI resume tailoring SaaS built with React, TypeScript, Cloudflare Workers, Supabase (PostgreSQL), and grounded Gemini pipelines. |
| **Product Genius AI**                 | Ground-up V2 re-architecture and real-time AI telemetry dashboard for a merchant personalization platform integrated with Python/FastAPI.   |
| **PQIS Enterprise Platform**          | 0-to-1 legacy Oracle APEX migration to an edge-deployed Astro and Cloudflare Workers architecture (<100ms global latency).                  |
| **Premium Property Management (PPM)** | Multi-portal enterprise real estate ERP (Admin, Vendor & Tenant portals) with multi-tier RBAC and RTK Query caching.                        |

---

## About This Repository

The site is built with **[Astro](https://astro.build)** (static output, zero unnecessary client hydration), **TypeScript (strict)**, and plain CSS. It was adapted from the open-source [SWP Freelancer Portfolio](https://github.com/Scintillaweb/swp-freelancer-portfolio) theme.

### Site features

- ⚡ **Fast by default**: prerendered static HTML, minimal vanilla JavaScript, 99+ Lighthouse performance
- ♿ **Accessible**: skip link, visible focus rings, keyboard-operable navigation, WCAG AA palette
- 🔍 **SEO built in**: canonical URLs, Open Graph and Twitter cards, JSON-LD structured data, generated sitemap, `robots.txt` and RSS feed
- 🧩 **Content collections**: typed Markdown schemas for projects (case studies) and services
- 🔒 **Privacy-friendly**: self-hosted variable fonts, no third-party tracking requests
- 🎞️ **Respects `prefers-reduced-motion`** and works without JavaScript

### Tech stack

| Category     | Technology                           |
| ------------ | ------------------------------------ |
| Framework    | Astro (static HTML output)           |
| Language     | TypeScript (strict)                  |
| Styling      | Plain CSS with custom properties     |
| Content      | Astro content collections (Markdown) |
| Integrations | `@astrojs/sitemap`, `@astrojs/rss`   |
| Tooling      | `@astrojs/check`                     |
| Hosting      | GitHub Pages                         |

---

## Getting Started

**Requirements:** Node.js 22.12+ (22.19+ or 24+ recommended) and npm 9.6.5+.

```bash
git clone https://github.com/SyedJamal030/syedjamal030.github.io.git
cd syedjamal030.github.io
npm install
npm run dev        # http://localhost:4321
```

| Command           | Purpose                              |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the local dev server           |
| `npm run build`   | Build the static site into `dist/`   |
| `npm run preview` | Preview the production build locally |
| `npm run check`   | Type-check TypeScript and templates  |

### Project structure

```
syedjamal030.github.io/
├── public/              # fonts, project images, favicons, manifest, robots.txt
└── src/
    ├── config/site.ts   # name, role, contact details, SEO defaults
    ├── content/
    │   ├── projects/    # case studies (Markdown)
    │   └── services/    # service pages (Markdown)
    ├── data/            # FAQ, stats, toolkit, process, testimonials, navigation
    ├── components/      # Astro components (home sections, cards, header, footer, SEO)
    ├── layouts/         # BaseLayout, PageLayout
    ├── lib/             # JSON-LD builders and helpers
    ├── pages/           # routes (home, about, services, work, contact, 404, rss)
    └── styles/          # tokens, base, components, sections, pages
```

### Using this as a template

Fork it and start in `src/config/site.ts`. Everything else (header, footer, metadata, structured data, sitemap, RSS) follows from it. Replace the logo, avatar, project images and copy with your own. See the [original theme documentation](https://github.com/Scintillaweb/swp-freelancer-portfolio#readme) for the full customisation guide.

---

## Credits & Licenses

- Theme: [SWP Freelancer Portfolio](https://github.com/Scintillaweb/swp-freelancer-portfolio) by Scintillaweb, MIT licensed
- Fonts: Space Grotesk and Inter Tight, [SIL Open Font License 1.1](https://openfontlicense.org/) (texts in `public/fonts/`)
- Personal content, project case studies, logo and avatar © Syed Muhammad Jamal Waheed. Please don't reuse them without permission.

## License

Code is released under the **MIT License**, keeping the original theme's copyright notice. Personal content and branding are excluded as noted above.

---

<sub>**Keywords:** Senior Software Engineer · Full-Stack Software Engineer · AI Product Engineer · TypeScript Developer · Next.js Developer · React Developer · PostgreSQL · Supabase · Cloudflare Workers · Remote Software Engineer · Developer Portfolio</sub>
