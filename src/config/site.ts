import type { SiteConfig } from "~/types";

/**
 * ============================================================
 *  THE ONE FILE TO EDIT FIRST
 * ============================================================
 *
 * Site configuration updated for Syed Jamal.
 */
export const siteConfig: SiteConfig = {
  name: "Syed Jamal | Senior Software Engineer — Full-Stack & AI Applications",

  logo: {
    header: { src: "/assets/logo.png", width: 164, height: 58 },
    footer: { src: "/assets/logo.png", width: 164, height: 58 },
  },

  author: "Syed Jamal",
  role: "Senior Software Engineer",
  title: "Syed Jamal | Senior Software Engineer",
  description:
    "Senior Software Engineer with 5+ years of experience architecting production full-stack web applications, AI-powered SaaS products, and edge backends in TypeScript, React, Next.js, PostgreSQL, and Cloudflare Workers.",
  url: "https://syedjamal030.github.io",
  ogImage: "/og-default.png",
  locale: "en",
  themeColor: "#BFA181",
  themeDarkColor: "#A98F67",
  yearsOfExp: "Five Years",

  contact: {
    email: "syed.jamal.waheed@gmail.com",
    phone: "+92 321 6228321",
    phoneHref: "+923216228321",
    location: "Based in Pakistan (UTC+5) · Remote-ready",
    availability:
      "Available for full-time remote roles and selective product contracts",
    formEndpoint: "https://formsubmit.co/7da8d2ea7fc4b73470825e0fbb5ddc72",
  },

  social: [
    {
      label: "GitHub",
      href: "https://github.com/syedJamal030/",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/syed-jamal-waheed",
      icon: "linkedin",
    },
  ],

  about:
    "Senior Software Engineer with 5+ years of experience delivering production full-stack web applications and AI products in TypeScript, React, Next.js, and serverless edge architectures.",

  copyrightHolder: "Syed Jamal",
};

export default siteConfig;
