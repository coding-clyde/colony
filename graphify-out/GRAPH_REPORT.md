# Graph Report - Colony  (2026-12-06)

## Corpus Check
- 52 files · ~8,860 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .icns 1, .ico 1)

## Summary
- 336 nodes · 597 edges · 21 communities (14 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `44fbf1bb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workspace.ts
- components/index.ts
- package.json
- compilerOptions
- tauri.conf.json
- route.rs
- commands.rs
- error.rs
- compilerOptions
- useToast.ts
- default.json
- Tauri + React + Typescript
- WorkspaceService
- colony-app
- Workspace
- Reglas del Proyecto
- state_store.rs

## God Nodes (most connected - your core abstractions)
1. `ColonyResult` - 22 edges
2. `compilerOptions` - 17 edges
3. `useAppStore()` - 15 edges
4. `react` - 13 edges
5. `useWorkspaceStore` - 12 edges
6. `Sidebar()` - 11 edges
7. `Inspector()` - 10 edges
8. `AppShell()` - 10 edges
9. `Button()` - 10 edges
10. `not_found()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Toast()` --calls--> `useToast()`  [EXTRACTED]
  src/components/Toast.tsx → src/hooks/useToast.ts
- `AppState` --references--> `RuntimeStateService`  [INFERRED]
  src-tauri/src/lib.rs → src-tauri/src/runtime.rs
- `create_route()` --calls--> `validate_glob_string()`  [EXTRACTED]
  src-tauri/src/commands.rs → src-tauri/src/domain/validation.rs
- `create_route()` --calls--> `validate_settle_ms()`  [EXTRACTED]
  src-tauri/src/commands.rs → src-tauri/src/domain/validation.rs
- `App()` --calls--> `AppShell()`  [EXTRACTED]
  src/App.tsx → src/components/AppShell.tsx

## Import Cycles
- None detected.

## Communities (21 total, 7 thin omitted)

### Community 0 - "workspace.ts"
Cohesion: 0.26
Nodes (16): api, AppInfo, ColonyError, Route, RouteCreateRequest, RouteNode, RouteUpdateRequest, Settings (+8 more)

### Community 1 - "components/index.ts"
Cohesion: 0.12
Nodes (30): react, App(), AppShell(), Badge(), BadgeProps, Button(), ButtonProps, CanvasPlaceholder() (+22 more)

### Community 2 - "package.json"
Cohesion: 0.06
Nodes (42): dependencies, @fontsource-variable/fraunces@^5.3.0, @fontsource-variable/instrument-sans@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, react@^19.1.0, react-dom@^19.1.0, @tauri-apps/api@^2, @tauri-apps/plugin-dialog@^2.9.0 (+34 more)

### Community 3 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleResolution, noEmit (+11 more)

### Community 4 - "tauri.conf.json"
Cohesion: 0.11
Nodes (17): app, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist (+9 more)

### Community 5 - "route.rs"
Cohesion: 0.06
Nodes (26): Checkpoint, Extension, NameContains, NameRegex, CheckpointData, Route, RouteCreateRequest, RouteNode (+18 more)

### Community 6 - "commands.rs"
Cohesion: 0.15
Nodes (24): app_info(), AppInfo, create_route(), create_watch_post(), delete_route(), delete_watch_post(), get_all_routes(), get_all_watch_posts() (+16 more)

### Community 7 - "error.rs"
Cohesion: 0.13
Nodes (13): CANNOT_CHANGE_WATCHPOST_NODE, ColonyError, INVALID_GLOB, INVALID_SETTLE_MS, MULTIPLE_MUTATIONS, NO_WATCHPOST_NODE, NO_WORKER_TASK, ROUTE_NAME_DUPLICATE (+5 more)

### Community 8 - "compilerOptions"
Cohesion: 0.25
Nodes (7): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, skipLibCheck, include

### Community 9 - "useToast.ts"
Cohesion: 0.36
Nodes (7): emit(), getSnapshot(), listeners, subscribe(), ToastMessage, toasts, useToast()

### Community 10 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "WorkspaceService"
Cohesion: 0.10
Nodes (7): AppState, run(), write_json_atomic(), SETTINGS_FILE, WORKSPACE_FILE, WorkspaceService, RuntimeStateService

### Community 18 - "Reglas del Proyecto"
Cohesion: 0.33
Nodes (5): 1.5. REGLA OBLIGATORIA DE BÚSQUEDA (AHORRO DE CONTEXTO), 1. Contexto (Graphify primero al explorar), 2. Límite estricto de carpeta, 3. Formato obligatorio en modo Plan y `PLAN.md`, Reglas del Proyecto

### Community 19 - "state_store.rs"
Cohesion: 0.67
Nodes (3): JournalEntry, STATE_FILE, StateStore

## Knowledge Gaps
- **13 isolated node(s):** `colony-app`, `Extension`, `NameContains`, `NameRegex`, `Checkpoint` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 146 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ColonyResult` connect `commands.rs` to `WorkspaceService`, `error.rs`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `useAppStore()` (e.g. with `getSnapshot()` and `subscribe()`) actually correct?**
  _`useAppStore()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `colony-app`, `Extension`, `NameContains` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `components/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11673469387755102 - nodes in this community are weakly interconnected._
- **Why does `react` connect `components/index.ts` to `useToast.ts`, `package.json`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0595959595959596 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._