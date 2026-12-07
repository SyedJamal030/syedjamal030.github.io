---
title: Product Genius AI merchant platform & V2 re-architecture
client: Product Genius AI
year: "2024 - 2026"
category: Product
excerpt: Re-architected a legacy Shopify merchant monolith into a modular TypeScript, Vite, and Next.js platform serving real-time AI telemetry.
description: Case study on re-architecting the Product Genius AI merchant platform using React, Vite, TypeScript, Next.js, and Python/FastAPI telemetry APIs.
image:
  src: /assets/projects/product-genius-ai.png
  alt: Product Genius AI - Landing Page Screenshot
  width: 900
  height: 675
services:
  [
    "Application Architecture",
    "AI Telemetry Integration",
    "Shopify App Engineering",
    "Next.js Migration",
  ]
technologies:
  [
    "React.js",
    "Next.js",
    "Vite",
    "TypeScript",
    "shadcn/ui",
    "Shopify Polaris",
    "Python / FastAPI",
  ]
results:
  - value: "V1 to V2"
    label: Zero-downtime architectural migration executed
  - value: "100%"
    label: Modular, feature-based codebase architecture
  - value: "Sub-50ms"
    label: Real-time AI telemetry dashboard state updates
externalUrl: https://www.productgenius.ai/
featured: true
order: 2
draft: false
---

## The cost of an unorganized legacy codebase

Product Genius AI delivers real-time e-commerce personalization driven by AI models that capture shopper micro-intentions like scroll velocity and hesitation. As merchant adoption grew, the original Shopify merchant application (V1) became an operational bottleneck.

The initial codebase relied on an unorganized React setup, outdated Shopify Polaris components, and tightly coupled state logic. Adding new configuration features or updating the analytics dashboard required digging through monolithic files, causing regression risks and slowing engineering velocity.

## What we did

Taking ownership of the merchant application architecture, I planned and executed a complete V1-to-V2 re-architecture without disrupting active merchant storefronts.

**Re-architected the application around domain features.** Shifted the codebase from a flat, file-type directory structure to a feature-based modular architecture—encapsulating domain logic, state hooks, components, and API handlers into isolated modules.

**Upgraded build tooling and strict static typing.** Replaced the legacy build pipeline with React and Vite to dramatically accelerate local builds and HMR, while introducing strict TypeScript interfaces across all API and telemetry data contracts.

**Established a tokenized component system.** Integrated shadcn/ui alongside Shopify Polaris design tokens to build custom, reusable analytics and configuration components that match native Shopify admin aesthetics while preserving full architectural flexibility.

**Integrated real-time AI telemetry endpoints.** Connected the merchant workspace directly to backend Python/FastAPI services streaming live model telemetry, shopper intent signals, and dynamic recommendation rules.

**Migrated marketing infrastructure to Next.js.** Replaced the legacy Framer marketing site with a custom Next.js application to gain full control over Core Web Vitals, SEO metadata, and deployment pipelines.

## What shipped

A production-ready V2 platform architecture that replaced the legacy monolith. The feature-based module boundaries, tokenized design system, and typed API contracts established during this rebuild formed the scalable foundation powering the merchant experience.

> Software scale depends on clean system boundaries. Enforcing strict typing and modular directory structures early prevents technical debt from crippling feature execution as products grow.

## What I would do differently

In addition to the core merchant dashboard rebuild, I migrated the public marketing site from Framer to Next.js during the same window to improve performance and maintainability.

Looking back as a Senior Software Engineer, executing a marketing platform migration simultaneously with a ground-up application re-architecture spread engineering bandwidth across two distinct release tracks. Decoupling marketing site timelines from core product re-architectures keeps engineering focus squarely on domain logic, API contracts, and real-time dashboard performance.
