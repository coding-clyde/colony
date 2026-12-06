# Graph Report - Colony  (2026-12-06)

## Corpus Check
- 35 files · ~4,116 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .icns 1, .ico 1)

## Summary
- 170 nodes · 262 edges · 17 communities (11 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b5c534e1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- components/index.ts
- package.json
- compilerOptions
- tauri.conf.json
- useToast.ts
- commands.rs
- store/index.ts
- compilerOptions
- scripts
- default.json
- Tauri + React + Typescript
- colony-app

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 17 edges
2. `useAppStore()` - 13 edges
3. `react` - 10 edges
4. `AppShell()` - 10 edges
5. `Button()` - 10 edges
6. `useToast()` - 8 edges
7. `scripts` - 7 edges
8. `Inspector()` - 7 edges
9. `Sidebar()` - 7 edges
10. `CanvasPlaceholder()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `AppShell()`  [EXTRACTED]
  src/App.tsx → src/components/AppShell.tsx
- `App()` --calls--> `useAppStore()`  [EXTRACTED]
  src/App.tsx → src/store/index.ts
- `AppShell()` --calls--> `Toast()`  [EXTRACTED]
  src/components/AppShell.tsx → src/components/Toast.tsx
- `CanvasPlaceholder()` --calls--> `useToast()`  [EXTRACTED]
  src/components/CanvasPlaceholder.tsx → src/hooks/useToast.ts
- `app_info()` --references--> `ColonyResult`  [EXTRACTED]
  src-tauri/src/commands.rs → src-tauri/src/error.rs

## Import Cycles
- None detected.

## Communities (17 total, 6 thin omitted)

### Community 0 - "react"
Cohesion: 0.10
Nodes (20): dependencies, @fontsource-variable/fraunces@^5.3.0, @fontsource-variable/instrument-sans@^5.3.0, @fontsource-variable/jetbrains-mono@^5.3.0, react@^19.1.0, react-dom@^19.1.0, @tauri-apps/api@^2, @fontsource-variable/fraunces (+12 more)

### Community 1 - "components/index.ts"
Cohesion: 0.27
Nodes (13): AppShell(), Badge(), BadgeProps, Button(), ButtonProps, CanvasPlaceholder(), ColonyMark(), Field() (+5 more)

### Community 2 - "package.json"
Cohesion: 0.12
Nodes (19): @tauri-apps/plugin-opener@^2, devDependencies, @tauri-apps/cli@^2, @types/react@^19.1.8, @types/react-dom@^19.1.6, typescript@~6.0.3, vite@^8.0.16, @vitejs/plugin-react@^6.0.2 (+11 more)

### Community 3 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleResolution, noEmit (+11 more)

### Community 4 - "tauri.conf.json"
Cohesion: 0.11
Nodes (17): app, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist (+9 more)

### Community 5 - "useToast.ts"
Cohesion: 0.31
Nodes (9): Toast(), emit(), getSnapshot(), getToastBorderColor(), listeners, subscribe(), ToastMessage, toasts (+1 more)

### Community 6 - "commands.rs"
Cohesion: 0.31
Nodes (4): app_info(), AppInfo, ColonyError, ColonyResult

### Community 7 - "store/index.ts"
Cohesion: 0.22
Nodes (7): AppApp, AppState, getSnapshot(), initialApps, listeners, state, subscribe()

### Community 8 - "compilerOptions"
Cohesion: 0.25
Nodes (7): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, skipLibCheck, include

### Community 9 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, check, dev, preview, tauri, typecheck

### Community 10 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

## Knowledge Gaps
- **1 isolated node(s):** `colony-app`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 81 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `components/index.ts`, `package.json`, `useToast.ts`, `store/index.ts`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `useAppStore()` (e.g. with `getSnapshot()` and `subscribe()`) actually correct?**
  _`useAppStore()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `colony-app` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.10461538461538461 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.12121212121212122 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._