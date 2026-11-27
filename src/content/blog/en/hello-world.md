---
title: Hello, world
description: Why this website ships no trackers, no cookies and almost no JavaScript, and what that means for your privacy and speed.
published: 2026-11-26
author: Example team
image:
  src: ../../../assets/blog/hello-world.png
  alt: The DK Example seal and the headline "Hello, world" on a light background.
---

This is the first post on the new website. It is a static page: the server sends finished HTML, so it loads fast on any device and works without JavaScript.

## What we left out

- **Cookies and trackers.** We do not need them to tell you about the product, so there is no cookie banner either.
- **Third-party requests.** Fonts, images and styles come from our own servers.
- **Client-side frameworks.** Pages render on our build server once, not in your browser every time.

## How it is served

| Layer | What it does |
|---|---|
| Cloudflare | TLS, caching and protection at the edge |
| Tunnel | Connects the edge to our server without opening any port |
| Caddy | Serves the prebuilt files with strict security headers |

Every page is also available as Markdown for assistants and readers that prefer plain text, and the whole site is summarised in [`/llms.txt`](/llms.txt).
