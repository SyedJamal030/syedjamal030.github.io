---
title: Clippo Studio video trimmer
client: Clippo Studio
year: "2026"
category: Product
excerpt: Client-side WebAssembly video splitter built to automate multi-platform clip preparation.
description: A case study on engineering Clippo Studio, a client-side video trimming web application built with Astro, React, TypeScript, FFmpeg WebAssembly, and Web Workers.
image:
  src: /assets/projects/clippo-studio.png
  alt: Clippo Studio web application interface displaying video timeline slider and splitting controls
  width: 900
  height: 675
services:
  [
    "Full-stack architecture",
    "WebAssembly media engineering",
    "Product engineering",
  ]
technologies:
  [
    "Astro",
    "React",
    "TypeScript",
    "FFmpeg WebAssembly",
    "Web Workers",
    "JSZip",
    "Tailwind CSS",
  ]
results:
  - value: "<1 min"
    label: Processing time to trim and package clips
  - value: "100%"
    label: Client-side processing with zero server uploads
  - value: "$0"
    label: Cloud video rendering costs
externalUrl: https://clippo-studio.web.app/
featured: false
order: 7
draft: false
---

## The problem with platform video limits

Social platforms impose strict video duration limits, such as 30-second and 60-second bounds on WhatsApp Status, Instagram Reels, and TikTok. Splitting long videos manually requires desktop editing software or cloud-based conversion tools.

Cloud services introduce latency, consume upload bandwidth, and force users to submit private video files to third-party servers. The workflow required a local, browser-native utility capable of trimming and segmenting media instantly without server storage or privacy compromises.

## What I built

Taking end-to-end ownership as a Senior Software Engineer, I architected Clippo Studio as a zero-backend web utility that executes video transcoding entirely on the user's device.

I designed the system around browser-native compute to eliminate server rendering infrastructure and bandwidth costs completely.

- **Client-side WebAssembly video engine.** Integrated `@ffmpeg/ffmpeg` compiled to WebAssembly, enabling native video trimming, re-encoding, and frame-accurate segment splitting directly inside the browser sandbox.
- **Multithreaded background processing.** Isolated heavy FFmpeg execution inside dedicated Web Workers with `SharedArrayBuffer` / cross-origin isolation headers so the main UI thread stays completely free of frame drops during render cycles.
- **Client-side archive generation.** Embedded `JSZip` to bundle multi-segment output files into a single structured `.zip` archive in memory, enabling one-click batch downloads.
- **Islands architecture.** Built the shell with Astro, React, DaisyUI, and Tailwind CSS, pairing interactive timeline range sliders with preset interval controls while keeping initial JavaScript hydration minimal.

## What shipped and impact

Clippo Studio compressed video preparation from a multi-step desktop editing task into a streamlined browser workflow completed in under one minute.

Processing media locally guarantees complete user data privacy and eliminates cloud compute expenses—allowing the application to scale to concurrent users with zero server rendering bottlenecks.

> Splitting long media for messaging and short-form apps used to require bloated software or slow cloud uploads. Running WebAssembly video conversion locally eliminated backend overhead while giving users complete privacy.

## What I would do differently

The current interface limits automated splits to fixed 30-second and 60-second presets. Adding a custom numerical input field will allow users to define arbitrary clip durations for non-standard platform limits.

Future iterations will also incorporate an edge media ingestion worker to fetch and stream supported public video URLs directly, eliminating the manual step of downloading source files to local disk prior to processing.
