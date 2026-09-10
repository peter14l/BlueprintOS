# Graph Report - .  (2026-09-10)

## Corpus Check
- Corpus is ~20,831 words - fits in a single context window. You may not need a graph.

## Summary
- 214 nodes · 368 edges · 14 communities (12 shown, 2 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.92)
- Token cost: 1,250 input · 380 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Docker & Codegen Architecture Engine|Docker & Codegen Architecture Engine]]
- [[_COMMUNITY_Canvas State & Spatial Partitioning|Canvas State & Spatial Partitioning]]
- [[_COMMUNITY_Authentication & Session Store|Authentication & Session Store]]
- [[_COMMUNITY_Build & Dev Dependencies Manifest|Build & Dev Dependencies Manifest]]
- [[_COMMUNITY_TypeScript Application Compiler Config|TypeScript Application Compiler Config]]
- [[_COMMUNITY_Canvas UI Toolbar & Navigation Controls|Canvas UI Toolbar & Navigation Controls]]
- [[_COMMUNITY_Production Core Dependencies|Production Core Dependencies]]
- [[_COMMUNITY_Error Isolation & Runtime Boundary|Error Isolation & Runtime Boundary]]
- [[_COMMUNITY_TypeScript Node Compiler Config|TypeScript Node Compiler Config]]
- [[_COMMUNITY_DPDP & GDPR Consent Suite Tests|DPDP & GDPR Consent Suite Tests]]
- [[_COMMUNITY_Product Roadmap & Architecture Specifications|Product Roadmap & Architecture Specifications]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 18 edges
2. `useCanvasStore` - 17 edges
3. `SpatialGrid` - 12 edges
4. `CanvasState` - 9 edges
5. `ArchitectureNode` - 9 edges
6. `Point` - 9 edges
7. `Rect` - 8 edges
8. `useAuthStore` - 7 edges
9. `scripts` - 6 edges
10. `generateDockerCompose()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Infra & Architecture Mode (Option A)` --references--> `generateDockerCompose()`  [INFERRED]
  PRD.md → src/codegen/dockerComposeGenerator.ts
- `Infra & Architecture Mode (Option A)` --references--> `generateDatabaseSQL()`  [INFERRED]
  PRD.md → src/codegen/supabaseSqlGenerator.ts
- `User Flow & Test Mode (Option B)` --references--> `generatePlaywrightTest()`  [INFERRED]
  PRD.md → src/codegen/playwrightGenerator.ts
- `Infinite Canvas Engine Specification` --references--> `screenToWorld()`  [INFERRED]
  PRD.md → src/core/coordinates.ts
- `Infinite Canvas Engine Specification` --references--> `SpatialGrid`  [INFERRED]
  PRD.md → src/core/spatial.ts

## Import Cycles
- None detected.

## Communities (14 total, 2 thin omitted)

### Community 0 - "Docker & Codegen Architecture Engine"
Cohesion: 0.11
Nodes (32): DockerComposeOutput, generateDockerCompose(), generatePlaywrightTest(), PlaywrightGeneratorOptions, generateColumnSQL(), generateDatabaseSQL(), generateTableSQL(), CodeDrawer() (+24 more)

### Community 1 - "Canvas State & Spatial Partitioning"
Cohesion: 0.13
Nodes (19): CanvasNodeProps, CanvasState, defaultNodes, initialSpatial, calculateZoom(), normalizeRect(), screenToWorld(), snapToGrid() (+11 more)

### Community 2 - "Authentication & Session Store"
Cohesion: 0.10
Nodes (22): AuthState, MOCK_USER, useAuthStore, UserProfile, CommandItem, CommandPalette(), CommandPaletteProps, CookieConsentBanner() (+14 more)

### Community 3 - "Build & Dev Dependencies Manifest"
Cohesion: 0.07
Nodes (27): devDependencies, autoprefixer, better-sqlite3, hono, @hono/node-server, js-yaml, postcss, tailwindcss (+19 more)

### Community 4 - "TypeScript Application Compiler Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+12 more)

### Community 5 - "Canvas UI Toolbar & Navigation Controls"
Cohesion: 0.24
Nodes (11): CanvasControls(), CanvasHeader(), CanvasHeaderProps, CanvasNode(), InfiniteCanvas(), InfiniteCanvasProps, NodeInspector(), useCanvasStore (+3 more)

### Community 6 - "Production Core Dependencies"
Cohesion: 0.22
Nodes (9): dependencies, clsx, gsap, lucide-react, react, react-dom, tailwind-merge, @types/gsap (+1 more)

### Community 7 - "Error Isolation & Runtime Boundary"
Cohesion: 0.25
Nodes (3): ErrorBoundary, Props, State

### Community 8 - "TypeScript Node Compiler Config"
Cohesion: 0.25
Nodes (7): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, skipLibCheck, include

## Knowledge Gaps
- **90 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+85 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What connects `name`, `private`, `version` to the rest of the system?**
  _90 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Docker & Codegen Architecture Engine` be split into smaller, more focused modules?**
  _Cohesion score 0.11074197120708748 - nodes in this community are weakly interconnected._
- **Should `Canvas State & Spatial Partitioning` be split into smaller, more focused modules?**
  _Cohesion score 0.1319073083778966 - nodes in this community are weakly interconnected._
- **Should `Authentication & Session Store` be split into smaller, more focused modules?**
  _Cohesion score 0.09659090909090909 - nodes in this community are weakly interconnected._
- **Should `Build & Dev Dependencies Manifest` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `TypeScript Application Compiler Config` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._