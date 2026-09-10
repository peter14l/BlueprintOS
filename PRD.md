# BlueprintOS — Product Requirements Document (PRD)

**Version:** 1.0.0  
**Product Title:** BlueprintOS  
**Positioning:** The Unified Living Software Blueprint (Bi-Directional Visual Architecture & Executable User-Journey Flows)  
**Status:** Architecture & Development Phase

---

## 1. Executive Summary

Modern software teams suffer from severe documentation decay. Architecture diagrams created in Figma, Miro, or Lucidchart become obsolete within days of commit merges, while end-to-end (E2E) integration test suites (Playwright, Cypress) are notoriously brittle and detached from product flow specifications.

**BlueprintOS** bridges visual system modeling directly to executable code through a dual-mode, bi-directional infinite canvas:
1. **Infra/Architecture Mode (Option A):** Visual service, database, cache, and queue modeling that compiles into production-ready `docker-compose.yml`, Supabase/PostgreSQL schema DDL, environment variables, and client scaffolding—and bi-directionally parses them back into nodes.
2. **User Flow & Test Mode (Option B):** Visual state machine and interaction flow designer that compiles into clean, type-safe TypeScript Playwright test suites, API contract checks, and assertions.
3. **Unified Bridge:** User interaction nodes map directly to underlying architecture nodes (e.g., action `Submit Order` binds directly to `Order Service API -> Postgres Transaction`).

---

## 2. Target Audience & Personas

- **Solo Builders & Indie Hackers:** Need to bootstrap full-stack architectures and database schemas rapidly without hand-writing repetitive Docker and database configurations.
- **Tech Leads & Staff Engineers:** Need living, authoritative architecture blueprints that stay synchronized with Git repositories via CI/CD.
- **Frontend & QA Engineers:** Want to visually construct end-to-end user journeys and generate resilient Playwright automation without manually writing verbose test scripts.

---

## 3. Product Principles & Non-Negotiables

1. **Code is King:** Diagrams that cannot compile to code or be parsed from code are useless. Every node and connection has a deterministic code representation.
2. **Deterministic & Non-AI-Slop:** Core operations rely on deterministic AST parsers, JSON schema validation, and structured templates. Generative AI is an optional assistive layer, never the structural foundation.
3. **Local-First & Git-Native:** The blueprint state is stored as a single plain human-readable specification file (`blueprint.json` or `blueprint.yaml`) directly in the project root alongside code.
4. **No Visual Bloat / Zero Emojis:** The interface must look and feel like an elite developer tool (Linear, Raycast, Zed) rather than a toy consumer whiteboard.

---

## 4. Phase Breakdown & Priority Roadmap

### Phase 0: The Core Engine (P0 - Absolute Essentials)
*Focus: Single-player canvas, dual-layer node models, deterministic bi-directional code generation for Docker Compose, Supabase SQL, and Playwright.*

- **P0.1: Unified Infinite Canvas Engine**
  - High-performance pan/zoom, grid snapping, spatial partitioning.
  - Layer toggle: `System Architecture` vs `User Journey Flow` with cross-layer link indicators.
  - Keyboard-first interaction model (`Space` drag, `V` select, `C` connect, `Cmd/Ctrl+K` command palette).
- **P0.2: Architecture Node Types & Schema**
  - Service / API Node (ports, environment variables, dependencies).
  - Database Node (PostgreSQL / Supabase with visual table definitions, columns, primary/foreign keys).
  - Cache / Queue Node (Redis / RabbitMQ with topic/queue definitions).
  - Storage / Object Node (S3 / Supabase Storage buckets).
- **P0.3: Flow Node Types & Schema**
  - Page / Route Node (URL route, initial state).
  - User Action Node (click, fill input, submit form, select option).
  - API / Network Trigger Node (maps to Architecture Service Node).
  - Assertion Node (URL assertion, element visibility, text match, HTTP response status).
- **P0.4: Code Generation Engines (Deterministic AST & Templates)**
  - Architecture -> `docker-compose.yml`, `schema.sql` (Postgres DDL / Supabase migrations), `.env.example`.
  - Flow -> Executable TypeScript `@playwright/test` suites.
- **P0.5: Bi-Directional Parser (Reverse Engine)**
  - Ingest `docker-compose.yml` and auto-layout architecture nodes and dependency connectors.
  - Ingest standard SQL DDL / Prisma schemas into database nodes.
- **P0.6: Persistence & Export**
  - Import/Export `blueprint.json` single-source file.
  - Live split-view code preview drawer with syntax highlighting and 1-click copy/download.

---

### Phase 1: Developer Workflow & Git Integration (P1)
- CLI tool (`blueprint-cli`) for headless compilation and schema validation in CI/CD pipelines.
- Live selector picker (embedded headless browser preview to click elements and bind selectors to Flow nodes).
- Support for additional targets: Terraform Docker/AWS modules, Prisma ORM schema output, Cypress runner export.
- Undo/Redo historical stack with deep immutable snapshots.

---

### Phase 2: Collaboration & Intelligence (P2)
- Multi-user real-time canvas collaboration via WebSockets / CRDTs (Yjs).
- Interactive test runner execution: run Playwright tests directly from the canvas and illuminate failing nodes with state snapshots.
- Natural language to architecture scaffolding ("Add a rate-limited Redis cache in front of User Service").

---

## 5. Multi-Agent Development Workstreams (Parallel Execution)

To accelerate implementation, the system is decomposed into four discrete, parallel engineering tracks:

1. **Agent 1: Core Canvas & State Engine (`engine-agent`)**
   - Canvas coordinate space, viewport panning, zooming, spatial grid, node drag-and-drop, bounding-box selection, and keyboard hotkey system.
2. **Agent 2: Node Component System & Visual UI (`ui-agent`)**
   - Node cards for Architecture (Services, Databases, Queues) and Flows (Routes, Actions, Assertions), connector sockets, wire-routing algorithms, and inspector property panels.
3. **Agent 3: Code Generation & AST Compilers (`codegen-agent`)**
   - Deterministic generators for `docker-compose.yml`, SQL DDL / Supabase migrations, and `@playwright/test` TypeScript files.
4. **Agent 4: Parser & Ingestion Engine (`parser-agent`)**
   - Reverse parser reading `docker-compose.yml` and SQL schemas into the unified `blueprint.json` schema.

---

## 6. Success Metrics & Validation Gate

- **Roundtrip Fidelity:** A user creates an architecture with 3 services and 2 databases -> exports `docker-compose.yml` -> re-imports the file -> zero loss of metadata or connections.
- **Runnable Output:** Generated Docker Compose files run successfully via `docker compose up -d` without syntax errors.
- **Passing Tests:** Generated Playwright spec files execute against target URLs using `npx playwright test` with clean assertion syntax.
