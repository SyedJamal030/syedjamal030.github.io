import type { ProcessStep } from "~/types";

export const process: ProcessStep[] = [
  {
    stage: "Stage 01",
    title: "Scope & Architecture",
    body: "Reviewing product specs, API requirements, and existing codebases. We map data models, state boundaries, auth/RBAC rules, and technical trade-offs before writing production code.",
    timing: "Week 1",
  },
  {
    stage: "Stage 02",
    title: "Foundations & Contracts",
    body: "Setting up repository structure, TypeScript types, API/database schemas, and core UI primitives. Shared contracts get locked in early to prevent frontend-backend integration bottlenecks.",
    timing: "Week 2",
  },
  {
    stage: "Stage 03",
    title: "Full-Stack & AI Build",
    body: "Implementing end-to-end features across React/Next.js interfaces, edge/serverless functions, database queries, and AI/media pipelines. Frequent staging builds keep stakeholders in the loop.",
    timing: "Weeks 3 to 5",
  },
  {
    stage: "Stage 04",
    title: "Audit & Handover",
    body: "Running Core Web Vitals, security, and error-handling checks before production rollout. You get clean, maintainable code with clear documentation for smooth ongoing ownership.",
    timing: "Week 6",
  },
];

export const processHeading = {
  eyebrow: "Engineering Process",
  title: "Four steps from technical requirements to production deployment.",
  intro:
    "Delivery moves fastest when system boundaries and expectations are clear. Each stage produces working software, clean architecture, and fast feedback loops.",
};
