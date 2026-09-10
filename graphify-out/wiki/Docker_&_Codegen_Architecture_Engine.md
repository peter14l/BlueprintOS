# Docker & Codegen Architecture Engine

> 43 nodes · cohesion 0.11

## Key Concepts

- **blueprint.ts** (29 connections) — `src/types/blueprint.ts`
- **CodeDrawer.tsx** (16 connections) — `src/components/CodeDrawer.tsx`
- **dockerComposeGenerator.ts** (12 connections) — `src/codegen/dockerComposeGenerator.ts`
- **playwrightGenerator.ts** (12 connections) — `src/codegen/playwrightGenerator.ts`
- **supabaseSqlGenerator.ts** (11 connections) — `src/codegen/supabaseSqlGenerator.ts`
- **ArchitectureNode** (9 connections) — `src/types/blueprint.ts`
- **supabaseSql.test.ts** (8 connections) — `tests/codegen/supabaseSql.test.ts`
- **dockerComposeParser.ts** (8 connections) — `src/parser/dockerComposeParser.ts`
- **dockerComposeParser.test.ts** (7 connections) — `tests/parser/dockerComposeParser.test.ts`
- **generateDockerCompose()** (6 connections) — `src/codegen/dockerComposeGenerator.ts`
- **generateDatabaseSQL()** (6 connections) — `src/codegen/supabaseSqlGenerator.ts`
- **CodeDrawer()** (6 connections) — `src/components/CodeDrawer.tsx`
- **ArchitectureEdge** (6 connections) — `src/types/blueprint.ts`
- **dockerCompose.test.ts** (5 connections) — `tests/codegen/dockerCompose.test.ts`
- **playwright.test.ts** (5 connections) — `tests/codegen/playwright.test.ts`
- **generatePlaywrightTest()** (5 connections) — `src/codegen/playwrightGenerator.ts`
- **FlowNode** (5 connections) — `src/types/blueprint.ts`
- **index.ts** (4 connections) — `src/codegen/index.ts`
- **ArchitectureDatabaseData** (4 connections) — `src/types/blueprint.ts`
- **FlowEdge** (4 connections) — `src/types/blueprint.ts`
- **generateTableSQL()** (3 connections) — `src/codegen/supabaseSqlGenerator.ts`
- **parseDockerCompose()** (3 connections) — `src/parser/dockerComposeParser.ts`
- **ArchitectureQueueData** (3 connections) — `src/types/blueprint.ts`
- **ArchitectureServiceData** (3 connections) — `src/types/blueprint.ts`
- **ColumnDefinition** (3 connections) — `src/types/blueprint.ts`
- *... and 18 more nodes in this community*

## Relationships

- [[Canvas State & Spatial Partitioning]] (5 shared connections)
- [[Canvas UI Toolbar & Navigation Controls]] (2 shared connections)

## Source Files

- `PRD.md`
- `src/codegen/dockerComposeGenerator.ts`
- `src/codegen/index.ts`
- `src/codegen/playwrightGenerator.ts`
- `src/codegen/supabaseSqlGenerator.ts`
- `src/components/CodeDrawer.tsx`
- `src/parser/dockerComposeParser.ts`
- `src/types/blueprint.ts`
- `tests/codegen/dockerCompose.test.ts`
- `tests/codegen/playwright.test.ts`
- `tests/codegen/supabaseSql.test.ts`
- `tests/parser/dockerComposeParser.test.ts`

## Audit Trail

- EXTRACTED: 102 (95%)
- INFERRED: 5 (5%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [[index]] to navigate.*