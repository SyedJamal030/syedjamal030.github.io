---
title: InstantCVFit AI resume tailor
client: InstantCVFit
year: "2026"
category: Product
excerpt: Full-stack AI resume tailoring platform built to automate ATS alignment and version control.
description: A case study on building InstantCVFit, an AI resume tailoring SaaS engineered with React, TypeScript, Cloudflare Workers, and Supabase (PostgreSQL).
image:
  src: /assets/projects/instantcvfit.png
  alt: InstantCVFit web application interface displaying resume customization tools and job description input
  width: 900
  height: 675
services:
  [
    "Full-stack architecture",
    "AI & edge integration",
    "PostgreSQL database design",
    "Product engineering",
  ]
technologies:
  [
    "React",
    "TypeScript",
    "Cloudflare Workers",
    "Supabase (PostgreSQL)",
    "Google Gemini API",
    "Fluent UI",
  ]
results:
  - value: "<2 min"
    label: Average time to tailor and export a targeted resume
  - value: "100%"
    label: Reduction in local PDF version clutter
  - value: "50/day"
    label: Generation quota supported per authenticated user
externalUrl: https://instantcvfit.web.app
featured: true
order: 1
draft: false
---

## The problem with manual application tailoring

High-volume technical job searches expose an immediate operational bottleneck. Every role requires a targeted resume aligned with specific keywords, domain terminology, and Applicant Tracking Systems (ATS).

Manually adjusting bullet points across dozens of applications quickly produces a chaotic pile of local PDF versions on disk. Meanwhile, generic AI writing tools frequently hallucinate job titles, invent non-existent technical skills, and output bloated prose. The workflow needed automated keyword alignment grounded strictly in real candidate experience, without local file clutter.

## What I built

Taking end-to-end ownership as a Senior Software Engineer, I architected and shipped InstantCVFit from initial database design to production deployment on Cloudflare Workers and Firebase Hosting.

I designed the system to parse raw resumes against target job descriptions, rewrite bullet points with strong action verbs, and enforce strict ATS formatting rules.

- **Client-side document parsing.** Integrated `pdf.js` directly within the React client to parse uploaded resume files and detect multi-column layouts locally before payload transmission—keeping raw user documents off third-party storage.
- **Grounded AI prompt pipeline.** Configured the Google Gemini API behind Cloudflare Workers edge functions with CORS protection and strict grounding instructions, ensuring the model never fabricates employment history, credentials, or dates.
- **Data persistence and auth with Supabase.** Structured PostgreSQL schemas with Row-Level Security (RLS) to store baseline resumes and versioned generation history. Configured Google OAuth alongside tiered rate-limiting middleware supporting 3 guest generations and 50 daily generations for authenticated users.
- **ATS-optimized browser rendering.** Built client-side PDF export workflows using Fluent UI and custom print stylesheets. Users inspect job-matched keywords directly in the workspace before generating clean, ATS-parseable PDFs via native browser print routines.

## What shipped and impact

The platform compressed an inefficient 30-minute manual editing session into a streamlined workflow completed in under two minutes per application.

Centralizing tailored resumes in a structured PostgreSQL database eliminated local file management entirely. Candidates maintain a single baseline resume in the app, generating targeted variations on demand with full version history.

> Tailoring a resume for every job application used to consume hours and leave dozens of orphaned files on disk. Automating the grounding and rendering pipeline reduced prep time to under two minutes while maintaining complete factual accuracy.

## What I would do differently

In the initial release, PDF text extraction runs on the main browser thread. For dense multi-page inputs, delegating layout parsing to a dedicated Web Worker thread will prevent UI frame drops on lower-end mobile devices.

Architectural iterations are also underway to introduce an in-app rich editor. Allowing candidates to make minor manual tweaks directly in the workspace avoids redundant LLM API calls, reducing latency and token costs while streamlining document staging for active job hunts.
