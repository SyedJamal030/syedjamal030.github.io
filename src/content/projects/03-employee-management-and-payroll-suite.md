---
title: Employee Management & Payroll Suite
client: Internal Product
year: "2025"
category: Product
excerpt: Automated internal payroll engine and time tracking suite built to eliminate spreadsheet overhead.
description: Full-stack internal web application built with React, TypeScript, Tailwind CSS, and Firebase to automate team hour tracking, live exchange rate conversions, and payroll slip generation.
image:
  src: /assets/projects/employee-management-and-payroll-suite.png
  alt: Employee Management & Payroll Suite
  width: 900
  height: 675
services:
  [
    "Full-Stack Development",
    "Internal Tooling",
    "Financial Automation",
    "RBAC & Database Design",
  ]
technologies:
  [
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Firebase Auth",
    "Firestore",
    "Firebase Hosting",
  ]
results:
  - value: "1 min"
    label: Processing time per employee payroll
  - value: "100%"
    label: Automated USD to PKR rate conversion
  - value: "0"
    label: Manual spreadsheets required for monthly audits
externalUrl: https://mega-employee-management-nos.firebaseapp.com/
featured: false
order: 6
draft: false
---

## The scaling bottleneck of manual spreadsheets

When our engineering team expanded between 2022 and 2025 to manage multiple parallel software projects, operational administration hit a wall. Time logging and monthly payroll calculations were managed entirely across separate Google Spreadsheets.

While spreadsheets worked for two or three developers, team growth made the process error-prone and slow. Managing payroll required manually auditing each employee log, calculating custom billable hours, applying live exchange rate conversions, and drafting individual payout slips.

## Architecting a lean full-stack solution

To eliminate this manual overhead, I designed and developed a dedicated internal management platform. Working as the sole full-stack engineer, I used AI-assisted prototyping to build the core architecture in two days, then expanded the system iteratively based on team feedback.

**Secure role-based authentication.** Integrated Firebase Authentication and Firestore security rules to enforce strict role-based access control (RBAC). Engineers log in to record daily project hours, while administrators retain full visibility over company-wide records, leave deductions, bonuses, and project allocations.

**One-click payroll calculations.** Built a flexible financial aggregation engine supporting both standard calendar months and custom multi-month settlement ranges. Administrators generate verified payrolls in a single step rather than computing totals manually.

**Automated currency conversion.** Embedded real-time FX API integration to retrieve live USD-to-PKR exchange rates, generating itemized payout slips with local currency breakdowns automatically.

**Lightweight project tracking.** Designed a structured project allocation schema in Firestore, allowing developers to tag hours directly to client projects without the clutter of heavyweight management tools.

## Operational impact

The platform completely replaced manual spreadsheet audits across the organization. Verifying hours and generating itemized payroll slips dropped from hours of manual work to under one minute per employee.

> Replacing spreadsheet tracking with a unified database model eliminated manual calculation errors and freed up critical leadership time every billing cycle.

## Next technical iterations

The current pipeline requires an administrator to trigger payment releases and deliver generated slips. The next planned iteration introduces Firebase Cloud Functions with transactional email integration to automate slip distribution upon payroll generation, establishing a fully autonomous workflow.
