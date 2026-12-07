---
title: Premium Property Management
client: Confidential Client
year: "2022 - 2024"
category: Product
excerpt: Modular dual-portal architecture designed to eliminate enterprise property management bloat.
description: Case study on architecting a high-density property management SaaS platform with React, TypeScript, RTK Query, Next.js, and strict RBAC.
image:
  src: /assets/projects/ppm.png
  alt: Premium Property Management - Transform Your Property Management Experience
  width: 900
  height: 675
services:
  [
    "Application Architecture",
    "System Design",
    "Technical Leadership",
    "RBAC & API Integration",
  ]
technologies:
  [
    "React.js",
    "Next.js",
    "TypeScript",
    "Redux Toolkit Query",
    "Tailwind CSS",
    "RBAC",
    "JWT",
    "Docker",
  ]
results:
  - value: "2"
    label: Isolated portal environments architected
  - value: "90%"
    label: Core application architecture authored directly
  - value: "0KB"
    label: External motion runtime libraries added
featured: true
order: 4
draft: false
---

> **Archival Note:** This application was developed as an enterprise client build. Due to client departure prior to commercial launch, live web addresses and source code repositories remain private. This case study focuses on technical leadership, system architecture, and engineering decisions executed during development.

## The problem with enterprise property platforms

Established property management systems like AppFolio offer extensive features, but their interfaces are notoriously congested. Navigation menus are overcrowded, operational workflows are buried, and day-to-day management tasks require navigating dense, unintuitive hierarchies.

The objective was to engineer a fast, clean alternative capable of supporting high-volume property operations without overwhelming the user. The platform required distinct web applications tailored to separate user roles:

1. **An Admin Operations Portal** to manage assets, maintenance dispatches, service requests, vendor pay orders, tenant leases, and double-entry ledger accounts.
2. **A Multi-Tenant Portal** allowing tenants to review lease agreements, initiate service requests, and process automated bill payments.
3. **A Public Marketing Platform** built with Next.js to showcase product workflows and convert prospective property managers with high-performance visuals.

## System architecture and technical execution

Serving as the lead application engineer alongside a co-lead, I directed client-side architecture while coordinating across a cross-functional team of backend engineers, QA testers, DevOps specialists, and product designers. I authored 90 percent of the application layer and personally integrated all REST API communication channels across both portals.

**Structured role-based access control.** Built a strict authorization flow using JWT tokens, React Context, and Redux Toolkit Query. This enabled the application to resolve permission tiers dynamically—granting super-admins, property managers, maintenance vendors, and tenants access only to authorized routes and mutations.

**Managed complex, high-density application state.** Property management involves heavy data mutation across accounts, ledger items, and maintenance logs. I leveraged Redux Toolkit Query for centralized caching, automated tag-based query invalidation, and background data synchronization. Form validation across data-dense financial views was standardized using Yup schemas.

**Created lightweight custom UI modules.** To prevent dependency bloat, I developed custom components in-house, including an embedded rich-text editor for email dispatching, virtualized/paginated data grids, and state-driven modal workflows.

**Engineered CSS-driven landing animations.** The public-facing Next.js site required animated UI elements to demonstrate platform workflows. Rather than importing heavy animation packages like Framer Motion, I built custom keyframe sequences using Tailwind CSS and inline SVG manipulation—delivering fluid visual feedback while keeping the JavaScript footprint minimal.

**Standardized containerized environments.** Partnered with DevOps to standardize Docker containers for local development and staging environments, eliminating runtime discrepancies across team setups and streamlining CI/CD deployment pipelines.

## What was delivered

The engineering phase produced a production-ready multi-portal system that passed all staging validation cycles and investor demonstrations.

- A modular Admin Operations Portal organizing enterprise property workflows into clean, categorical modules without interface clutter.
- A secure Tenant Portal providing isolated views for billing, lease tracking, and maintenance dispatch.
- A high-speed marketing site built with Next.js and Tailwind CSS, optimized for Lighthouse performance through zero-runtime CSS and SVG animations.

> Decoupling server state caching from local layout state allowed the admin interface to render thousands of property records cleanly without dropping frames during prolonged user sessions.

## Technical takeaways

Leading the application architecture for this platform reinforced critical lessons in enterprise system design, cross-functional coordination, and state optimization. Enforcing strict state boundaries and avoiding unnecessary third-party packages proved essential for maintaining speed and predictability in large-scale SaaS applications.
