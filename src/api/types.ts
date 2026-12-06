/**
 * Colony API types — espejo de los tipos Rust (serde camelCase).
 */

export type Theme = "system" | "dark" | "light";

export interface Settings {
  theme: Theme;
  animations: boolean;
  keepRunningInTray: boolean;
  startMinimized: boolean;
  defaultSettleMs: number;
  journalPageSize: number;
}

export type RouteNode =
  | { type: "watchPost"; id: string }
  | { type: "checkpoint"; id: string }
  | { type: "workerTask"; id: string };

export interface WatchPost {
  id: string;
  title: string;
  desc: string;
  icon?: string | null;
  path?: string | null;
  thisRoute?: string | null;
  nodes: RouteNode[];
  createdAt: string;
  updatedAt: string;
  pinned: boolean;
  archived: boolean;
}

export interface Route {
  id: string;
  name: string;
  desc?: string | null;
  icon?: string | null;
  node?: string | null;
  globs: string[];
  settleMs?: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface Workspace {
  schemaVersion: number;
  watchPosts: WatchPost[];
  routes: Route[];
  settings: Settings;
}

export interface AppInfo {
  productName: string;
  version: string;
  tauriVersion: string;
  rustVersion: string;
}

export interface ColonyError {
  code: string;
  message: string;
  details?: unknown;
}

export interface WatchPostCreateRequest {
  id: string;
  title?: string;
  desc?: string;
  icon?: string;
  path: string;
  thisRoute?: string;
  pinned?: boolean;
}

export interface WatchPostUpdateRequest {
  title?: string;
  desc?: string;
  icon?: string | null;
  path?: string;
  thisRoute?: string | null;
  nodes?: RouteNode[];
  pinned?: boolean;
  archived?: boolean;
}

export interface RouteCreateRequest {
  name: string;
  desc?: string;
  icon?: string;
  node?: string;
  globs?: string[];
  settleMs?: number;
}

export interface RouteUpdateRequest {
  name?: string;
  desc?: string;
  icon?: string | null;
  node?: string | null;
  globs?: string[];
  settleMs?: number | null;
}
