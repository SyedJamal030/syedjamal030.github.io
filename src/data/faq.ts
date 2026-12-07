import type { FaqItem } from "~/types";

export const faq: FaqItem[] = [
  {
    question: "What types of engagements do you accept?",
    answer:
      "I am available for full-time remote Senior Software Engineer (Full-Stack & AI) roles and selective product contracts. Contracts range from zero-to-one MVP builds taking two to six weeks down to legacy migrations and performance audits.",
  },
  {
    question: "What is your primary technical stack?",
    answer:
      "My core stack is TypeScript, React, Next.js, Node.js, PostgreSQL (Supabase), Firebase, and Cloudflare Workers. For AI applications, I build grounded LLM pipelines and streaming interfaces using the Google Gemini and OpenAI APIs, paired with clean UI systems in Tailwind CSS and shadcn/ui.",
  },
  {
    question: "Can you work directly alongside our existing engineering team?",
    answer:
      "Yes. I integrate directly into your existing workflow—participating in architecture reviews, shipping structured pull requests, and collaborating smoothly across Python/FastAPI, Django, DevOps, and design teams.",
  },
  {
    question: "Can you own features end-to-end across frontend and backend?",
    answer:
      "Yes. I routinely own features across the full stack—designing relational and NoSQL schemas, implementing RBAC and OAuth authentication, writing rate-limited serverless APIs, and integrating Stripe webhooks alongside the UI.",
  },
  {
    question: "How do you ensure code quality and performance?",
    answer:
      "I write strictly typed TypeScript with explicit data contracts, modular boundaries, and minimal third-party bloat. Every release includes Core Web Vitals optimization, edge caching, responsive testing, and WCAG accessibility compliance.",
  },
  {
    question: "How do we start a project or hiring discussion?",
    answer:
      "Send over your job description or project requirements. I will review the technical scope and reply within one business day with clear next steps.",
  },
];

export const faqHeading = {
  eyebrow: "FAQ",
  title: "Common questions about technical stack, engagements, and hiring.",
  asideTitle: "Have a specific question?",
  asideBody:
    "Send over your job description or product requirements. I will review the scope and reply with availability within one business day.",
};
