/**
 * Copy blocks for the homepage sections that are one-of-a-kind.
 * Longer, repeating content lives in its own data file or content
 * collection instead.
 */

export const hero = {
  greeting: "Hello, I am",
  /** Rendered on two lines. */
  nameLines: ["Syed", "Jamal"],
  intro:
    "Senior software engineer building full-stack web applications and AI products that handle complex data, load instantly, and scale cleanly.",
  ctaLabel: "See the work",
  ctaHref: "/work/",
  photo: {
    src: "/assets/avatar.png",
    alt: "Syed Jamal, senior software engineer",
    width: 960,
    height: 1210,
  },
  aside: {
    roleLine: ["Senior Software Engineer", "TypeScript, Next.js, AI & Edge"],
    title: ["Full-Stack", "Architecture"],
    /** Small avatar stack — decorative, so the images carry empty alt text. */
    stack: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cloudflareworkers/cloudflareworkers-original.svg",
    ],
    stackBadge: "100%",
    kpi: "5+",
    kpiLabel: "years shipping production apps",
    note: "Based in Pakistan (UTC+5) · Remote-ready",
  },
};

export const collaborate = {
  eyebrow: "Engineering Collaboration",
  title:
    "You bring the product requirements, and I handle execution from UI architecture down to APIs, edge workers, and database schemas.",
  body: "I work directly with founders, engineering leaders, and product managers who need reliable, production-ready software. Whether you need an AI-powered SaaS built from zero to one or a legacy monolith modernized without downtime, I take ownership from architecture to deployment.",
  badge: "5+ Years Engineering Experience",
  ctaLabel: "Discuss Your Project",
  ctaHref: "/contact/",
  images: [
    {
      src: "/assets/resource/developer-reviewing-web-app-architecture.png",
      alt: "Software engineer reviewing full-stack application architecture and API contracts on a laptop screen",
      width: 760,
      height: 760,
    },
    {
      src: "/assets/resource/frontend-engineer-analyzing-component-performance.png",
      alt: "Senior software engineer analyzing system performance and code structure",
      width: 760,
      height: 760,
    },
  ],
};

export const about = {
  eyebrow: "Background",
  title:
    "Five years of shipping production software taught me to keep systems simple and focus on execution.",
  body: "I spent the last five years building and scaling web platforms for growth-stage startups and enterprise teams. I work across the entire stack—from modular React and Next.js interfaces down to Cloudflare Workers, PostgreSQL schemas, authentication, and LLM pipelines.",
  points: [
    "End-to-end feature ownership from UI components down to API middleware and database queries.",
    "Maintainable, clean architectures over heavy dependencies and over-engineered abstractions.",
    "Direct, transparent updates with zero technical posturing or fluff.",
  ],
  image: {
    src: "/assets/resource/senior-frontend-engineer-reviewing-web-app-code.png",
    alt: "Senior software engineer reviewing full-stack web application code and architecture",
    width: 900,
    height: 954,
  },
  badge: {
    value: "5+",
    label:
      "Years building production full-stack applications with TypeScript, React, Next.js, and serverless backends.",
  },
  ctaLabel: "See the work",
  ctaHref: "/work/",
};

export const servicesHeading = {
  eyebrow: "Services",
  title: "How I help engineering teams ship better software products.",
  ctaLabel: "Discuss an engagement",
  ctaHref: "/contact/",
};

export const workHeading = {
  eyebrow: "Selected Work",
  title: "Production applications and technical case studies.",
};

export const journalHeading = {
  eyebrow: "Articles",
  title: "Notes on full-stack architecture, AI workflows, and web performance.",
  ctaLabel: "Read all articles",
  ctaHref: "/journal/",
};

export const cta = {
  title: "Ready to scale your product or ship a critical full-stack feature?",
  body: "Send over your product goals, team needs, or technical requirements. I will review the details and respond with clear next steps within one business day.",
  primaryLabel: "Get in touch",
};
