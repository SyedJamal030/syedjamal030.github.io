---
title: PQIS Enterprise Platform
client: Pakistan Quality Inspection Services
year: "2026"
category: Web
excerpt: Legacy Oracle APEX migration to a static Astro architecture on Cloudflare Workers.
description: Case study on modernizing a legacy B2B textile quality inspection platform using Astro, TypeScript, Tailwind CSS, and Cloudflare Workers edge infrastructure.
image:
  src: /assets/projects/pqis.com.pk.png
  alt: Pakistan Quality Inspection Service - Landing Page Screenshot
  width: 900
  height: 675
services:
  [
    "System Architecture",
    "Legacy Modernization",
    "Edge Infrastructure",
    "Custom Vector Engineering",
  ]
technologies:
  [
    "Astro",
    "TypeScript",
    "Cloudflare Workers",
    "Tailwind CSS",
    "DaisyUI",
    "SVG",
  ]
results:
  - value: "100%"
    label: Decoupled from legacy database rendering
  - value: "60fps"
    label: Native vector map transition performance
  - value: "<100ms"
    label: Edge response latency via Cloudflare Workers
featured: true
order: 3
draft: false
---

> **Archival Note:** This project was executed as a technical modernization client build. Following contract completion, the project was archived and the original infrastructure altered. This case study focuses on the system architecture, edge static migration, and custom SVG component engineering executed during development.

## The legacy APEX bottleneck

PQIS provides B2B textile inspection services, competing directly with global compliance authorities like SGS. However, their original web presence was hosted on an unoptimized Oracle APEX single-page application.

The legacy platform suffered from cluttered visual layouts, slow database-backed response times, fragmented navigation, and severe mobile layout failures. To win contracts with international enterprise buyers, the company required a modern, fast, and authoritative digital platform.

## Modernizing architecture with Astro and edge compute

As the lead engineer on the build, I owned the complete technical migration from 0 to 1—replacing the monolithic single-page legacy layout with a structured, multi-page platform optimized for edge speed, SEO, and clarity, while configuring DNS routing, email infrastructure, and automated edge deployments.

**Static architectural migration with Astro.** Shifted the platform from dynamic server-side page generation to prerendered static HTML using Astro. Serving static assets directly at the edge eliminated database round-trips for operational and compliance pages, cutting response latency to under 100ms.

**Custom interactive coverage map.** Built an interactive regional compliance map component ("Core Coverage Footprint") from scratch using dark-themed vector paths instead of heavy third-party GIS libraries. Implemented asynchronous state logic where selecting an operational node, such as Karachi, triggers hardware-accelerated zoom and pan transitions with an instant reset handler.

**Serverless edge deployment.** Configured Cloudflare Workers to serve static assets at the edge alongside serverless API handlers for inquiry submissions, custom security headers, and domain routing without managing origin servers.

**Responsive design system.** Engineered a clean UI using Tailwind CSS and DaisyUI, converting dense compliance and inspection specifications into categorized, scannable layouts tailored for international procurement managers.

## Technical delivery

The migration converted an unstable database-coupled application into an edge-hosted enterprise web platform.

- Replaced a legacy Oracle APEX monolith with a prerendered, edge-hosted Astro architecture.
- Authored a zero-dependency SVG vector map delivering fluid 60fps transitions across mobile and desktop viewports.
- Established edge routing, security headers, and serverless inquiry handling via Cloudflare Workers for sub-100ms global delivery.

> Decoupling static operational content from heavy enterprise databases eliminated latency barriers while establishing a professional footprint for global B2B clients.

## Technical takeaways

Migrating legacy B2B platforms away from monolithic database engines to edge-served static architectures provides immediate latency and reliability gains. Building interactive visual elements using raw SVG vector manipulation and lightweight state logic rather than heavy GIS frameworks keeps bundle sizes minimal and guarantees predictable execution across low-power client devices.
