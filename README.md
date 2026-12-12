# BlueprintOS

> **The Unified Living Software Blueprint**  
> Bi-directional visual architecture modeling and executable user-journey flow canvas for modern engineering teams.

[![Deploy to GitHub Pages](https://github.com/peter14l/BlueprintOS/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/peter14l/BlueprintOS/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-61dafb?logo=react)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)

---

## Overview

Software systems suffer from documentation decay: static diagrams drawn in Figma, Miro, or Lucidchart become obsolete within days of commit merges, while end-to-end (E2E) integration test suites (Playwright, Cypress) remain brittle and disconnected from architectural specifications.

**BlueprintOS** bridges visual system modeling directly to executable code through a dual-mode, bi-directional infinite canvas:

1. **Infra & System Architecture Mode (Option A):** Visually model services, databases, caches, and queues. BlueprintOS compiles your canvas directly into production-ready `docker-compose.yml`, PostgreSQL/Supabase schema DDL, and environment variables.
2. **User Journey & E2E Test Flow Mode (Option B):** Visually construct screen routes, user interactions, and assertions. BlueprintOS compiles flows directly into executable, type-safe TypeScript `@playwright/test` suites.
3. **The Unified Bridge:** Connect user interactions directly to the underlying architecture services that execute them (e.g., `User Action: Submit Order` binds directly to `Order Service API -> PostgreSQL Transaction`).

---

## Key Features

- **Bi-Directional Code & AST Compilers:** Import existing `docker-compose.yml` or SQL DDL files to render interactive architecture nodes, or design visually and export clean code with live split-view code preview.
- **Deterministic & Non-AI-Dependent:** Core compilation relies on deterministic Abstract Syntax Tree (AST) generators and structured schema templates. Generative AI is strictly optional.
- **Minimalistic Hono + SQLite Backend:** Ultra-lightweight optional backend powered by [Hono](https://hono.dev/) and WAL-mode [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) for instant snapshot persistence without heavyweight container overhead.
- **Industrial Precision UI:** Designed with high information density, dark system aesthetics, and clean geometric typography inspired by Linear, Raycast, and Zed. Zero visual clutter, zero emojis.
- **High-Performance Infinite Canvas:** Hardware-accelerated viewport pan/zoom, spatial grid partitioning, magnetic port wire routing, and keyboard accelerators (`Space`, `V`, `C`, `G`, `Tab`, `Cmd/Ctrl+K`).
- **GraphRAG-Ready Knowledge Graph:** Pre-integrated with `/graphify`, featuring self-contained interactive force-directed visualizer (`graph.html`) and agent-crawlable wiki documentation.

---

## Architectural Layout

```
┌────────────────────────────────────────────────────────────────────────┐
│                      BLUEPRINTOS UNIFIED CANVAS                        │
│                                                                        │
│   [ Route: /login ] ────────► [ Action: Submit LoginForm ]             │
│                                           │                            │
│                                           ▼ (Triggers Service)         │
│   [ API Gateway Service ] ──► [ Auth Service ]                         │
│            │                             │                             │
│            ▼                             ▼                             │
│   [ Postgres Database ]          [ Redis Session Cache ]               │
│                                                                        │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
       ┌────────────────────────────┴────────────────────────────┐
       ▼                                                         ▼
 [ FRONTEND / QA COMPILER ]                                [ BACKEND / INFRA COMPILER ]
 • Playwright TypeScript Specs                             • docker-compose.yml
 • Route Navigation Assertions                             • PostgreSQL / Supabase DDL
 • API Contract Tests                                      • .env.example configuration
```

---

## Specification Schema (`blueprint.json`)

The entire system specification lives as an open, Git-native JSON schema:

```json
{
  "version": "1.0.0",
  "project": "E-Commerce Microservices",
  "architecture": {
    "services": [
      {
        "id": "srv-api-gateway",
        "name": "api-gateway",
        "image": "node:20-alpine",
        "ports": ["8080:8080"],
        "env": ["PORT=8080", "DB_URL=postgres://..."],
        "depends_on": ["srv-postgres", "srv-redis"]
      }
    ],
    "databases": [
      {
        "id": "srv-postgres",
        "name": "postgres-db",
        "engine": "postgres:16",
        "tables": ["users", "sessions", "orders"]
      }
    ]
  },
  "flows": [
    {
      "id": "flow-auth",
      "name": "User Authentication Journey",
      "steps": [
        { "type": "route", "url": "/login" },
        { "type": "action", "action": "fill", "selector": "#email" },
        { "type": "action", "action": "click", "selector": "button[type=submit]" },
        { "type": "assert", "condition": "urlMatches", "expected": "/dashboard" }
      ]
    }
  ]
}
```

---

## Getting Started

### Prerequisites
- Node.js 20+
- npm, pnpm, or bun

### 1. Installation
```bash
git clone https://github.com/peter14l/BlueprintOS.git
cd BlueprintOS
npm install
```

### 2. Running Frontend Canvas
```bash
npm run dev
```
Open `http://localhost:3000` to launch the interactive canvas.

### 3. Running Minimal Persistence Server (Optional)
```bash
npm run server
```
Runs the ultra-fast Hono + SQLite backend at `http://localhost:3001` with automated schema migrations and WAL journaling. This server also powers the early-access waitlist (`POST /api/waitlist`, `GET /api/waitlist/count`).

### 4. Running Tests & Compilers
```bash
npm test
```

### 5. Production Build
```bash
npm run build
```
Builds optimized production assets into `dist/` ready for static hosting.

> **Waitlist in production:** GitHub Pages is static — the signup form needs a live endpoint. Set the `BLUEPRINT_API_URL` repository secret (e.g. your deployed server on Render/Railway/Fly) and the deploy workflow bakes it in as `VITE_BLUEPRINT_API_URL`. Locally it defaults to `http://localhost:3001`.

---

## Interactive Knowledge Graph & Wiki

BlueprintOS includes an automated knowledge graph audit generated via `graphify`:
- **Interactive Visualizer**: Open `graphify-out/graph.html` directly in any web browser to explore force-directed relationship clusters.
- **Agent Wiki**: Markdown articles and community breakdown available in `graphify-out/wiki/`.
- **Audit Report**: See `graphify-out/GRAPH_REPORT.md` for detected god nodes, surprising bridges, and modular cohesion metrics.

---

## Project Structure

```
BlueprintOS/
├── .github/workflows/       # GitHub Pages automated CI/CD pipeline
├── graphify-out/            # Generated knowledge graph, HTML visualizer & wiki
│   ├── graph.html           # Standalone interactive D3/force-directed viewer
│   ├── graph.json           # Raw graph data & edge relationships
│   ├── GRAPH_REPORT.md      # Structural audit report
│   └── wiki/                # Community and node documentation
├── src/
│   ├── auth/                # Session store and mock profile provider
│   ├── codegen/             # Deterministic AST compilers (Docker, SQL, Playwright)
│   ├── components/          # Canvas engine, header, node views, and drawers
│   ├── core/                # Viewport coordinates, canvasStore, and spatial index
│   ├── hooks/               # Canvas hotkeys and pan/zoom bindings
│   ├── parser/              # Reverse docker-compose / SQL AST parsers
│   └── types/               # TypeScript schemas for blueprint and canvas
├── tests/                   # Vitest unit test suites for codegen & canvas logic
├── server.ts                # Minimal Hono + better-sqlite3 persistence backend
├── vite.config.ts           # Vite bundler configuration
└── package.json             # Project dependencies and script runner
```

---

## Contributing & Development Principles

1. **Code is King:** If a node or connection cannot compile to executable code or be parsed back, it doesn't belong on the canvas.
2. **No Visual Bloat:** Zero decorative emojis, strict adherence to industrial precision design tokens.
3. **Local-First & Git-Native:** Single JSON source of truth (`blueprint.json`) designed to sit directly in your Git repository.

---

## License

Distributed under the MIT License. Built for engineers and founders who demand living, executable architecture.
