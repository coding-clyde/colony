/**
 * Colony API client — llamadas IPC al backend Rust.
 */
import { invoke } from "@tauri-apps/api/core";
import type {
  AppInfo,
  Route,
  RouteCreateRequest,
  RouteUpdateRequest,
  Settings,
  WatchPost,
  WatchPostCreateRequest,
  WatchPostUpdateRequest,
  Workspace,
} from "./api/types";

export const api = {
  ping: (): Promise<string> => invoke("ping"),

  appInfo: (): Promise<AppInfo> => invoke("app_info"),

  loadWorkspace: (): Promise<Workspace> => invoke("load_workspace"),

  getAppDataDir: (): Promise<string> => invoke("get_app_data_dir"),

  openDataFolder: (): Promise<void> => invoke("open_data_folder"),

  getSettings: (): Promise<Settings> => invoke("get_settings"),

  updateSettings: (settings: Settings): Promise<Settings> =>
    invoke("update_settings", { settings }),

  getWatchPosts: (): Promise<WatchPost[]> => invoke("get_all_watch_posts"),

  getWatchPost: (id: string): Promise<WatchPost> =>
    invoke("get_watch_post", { id }),

  createWatchPost: (request: WatchPostCreateRequest): Promise<WatchPost> =>
    invoke("create_watch_post", { request }),

  updateWatchPost: (
    id: string,
    request: WatchPostUpdateRequest,
  ): Promise<WatchPost> => invoke("update_watch_post", { id, request }),

  deleteWatchPost: (id: string): Promise<void> =>
    invoke("delete_watch_post", { id }),

  getRoutes: (): Promise<Route[]> => invoke("get_all_routes"),

  getRoute: (id: string): Promise<Route> => invoke("get_route", { id }),

  getRouteByName: (name: string): Promise<Route> =>
    invoke("get_route_by_name", { name }),

  createRoute: (request: RouteCreateRequest): Promise<Route> =>
    invoke("create_route", { request }),

  updateRoute: (id: string, request: RouteUpdateRequest): Promise<Route> =>
    invoke("update_route", { id, request }),

  deleteRoute: (id: string): Promise<void> => invoke("delete_route", { id }),

  reorderRoutes: (order: string[]): Promise<Route[]> =>
    invoke("reorder_routes", { order }),
};

export default api;
