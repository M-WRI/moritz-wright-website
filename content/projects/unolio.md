---
title: Unolio
number: "03"
tagline: Localization platform for AI agents
category: Localization Platform
stack: SaaS, AI / MCP
tags:
  - SaaS
  - AI
  - MCP
  - Full Stack
  - Localization
year: 2026
featured: true
image: /images/unolio/thumb.jpg
heroImage: /images/unolio/cover.jpg
imageFit: contain
imageBg: "#0c0a1a"
github:
demo: https://www.unolio.com
overlay: Drafts into Releases.
aboutHeading: Localization your AI can drive.
features:
  - title: MCP server built in
    description: 28 tools let Claude Code, Cursor, or any MCP client find missing strings, draft, validate, and sync without pasting exports into chat.
  - title: Drafts, not overwrites
    description: Every write from an API token lands as a draft. People approve in the editor, with history and one-click restore.
  - title: QA with context
    description: Placeholder, markup, whitespace, and length checks, a team glossary, key notes, and outdated flags when the source changes.
  - title: Git in the loop
    description: GitHub App or GitLab. Sync opens a pull request or commits directly, and can block on QA errors.
  - title: Built for teams
    description: Workspaces, roles, scoped hashed API tokens, passkeys, two-factor, and AES-256-GCM encrypted credentials.
tech:
  - name: React 19 + React Router 7
    detail: Web App (Vite SPA)
  - name: TanStack Query · Table · Virtual
    detail: Data Layer & Editor Grid
  - name: Fastify 5
    detail: REST API under /api/v1
  - name: MCP SDK
    detail: Streamable HTTP Server
  - name: Prisma + Postgres
    detail: Database
  - name: GitHub App · Stripe
    detail: Git Sync & Billing
  - name: Turborepo + pnpm
    detail: Monorepo, Shared Contracts
  - name: Next.js
    detail: Marketing Site
screenshots:
  - src: /images/unolio/editor.jpg
    label: Translation editor with six languages
  - src: /images/unolio/review.jpg
    label: Needs review, with AI drafts waiting for approval
  - src: /images/unolio/qa.jpg
    label: QA errors for placeholders and markup
  - src: /images/unolio/log.jpg
    label: Activity log of writes from Claude Code over MCP
  - src: /images/unolio/mcp.jpg
    label: Scoped tokens and the MCP client config
  - src: /images/unolio/glossary.jpg
    label: Team glossary the agent has to follow
  - src: /images/unolio/projects.jpg
    label: Projects with release readiness per language
---

A localization platform built for AI agents. Connect Claude Code, Cursor, or any MCP client: it finds missing strings, follows your glossary, drafts every language for review, and syncs approved files to Git.

## About

Unolio treats the AI as a contributor, not a black box. An agent connects over MCP with a scoped token, reads what is missing, and writes drafts. QA checks placeholders, markup, and the glossary on every write. People review in a fast grid editor, and approved files go to GitHub or GitLab as a pull request. I designed and built it across the stack: a Fastify API with Prisma and Postgres, a React Router web app, the MCP server, Git and Stripe integrations, and the Next.js marketing site, all in one pnpm and Turborepo monorepo with shared contracts and CI gates.
