/**
 * Workspace store — estado persistido en el backend (Zustand).
 */
import { create } from "zustand";
import api from "../api";
import type {
  Route,
  RouteCreateRequest,
  RouteUpdateRequest,
  Settings,
  WatchPost,
  WatchPostCreateRequest,
  WatchPostUpdateRequest,
  Workspace,
} from "../api/types";

interface WorkspaceState {
  workspace: Workspace | null;
  loading: boolean;
  error: string | null;

  load: () => Promise<void>;
  setSettings: (settings: Settings) => Promise<void>;

  createWatchPost: (request: WatchPostCreateRequest) => Promise<WatchPost>;
  updateWatchPost: (
    id: string,
    request: WatchPostUpdateRequest,
  ) => Promise<WatchPost>;
  deleteWatchPost: (id: string) => Promise<void>;

  createRoute: (request: RouteCreateRequest) => Promise<Route>;
  updateRoute: (id: string, request: RouteUpdateRequest) => Promise<Route>;
  deleteRoute: (id: string) => Promise<void>;
  reorderRoutes: (order: string[]) => Promise<void>;
}

const emptyWorkspace: Workspace = {
  schemaVersion: 1,
  watchPosts: [],
  routes: [],
  settings: {
    theme: "system",
    animations: true,
    keepRunningInTray: true,
    startMinimized: false,
    defaultSettleMs: 2000,
    journalPageSize: 100,
  },
};

function errorMessage(error: unknown): string {
  if (typeof error === "string") return error;
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message: unknown }).message);
  }
  return "Unexpected error";
}

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  workspace: null,
  loading: false,
  error: null,

  load: async () => {
    set({ loading: true, error: null });
    try {
      const workspace = await api.loadWorkspace();
      set({ workspace, loading: false });
    } catch (error) {
      // Sin backend (por ejemplo, `vite` en navegador) mantenemos la app usable.
      set({
        workspace: get().workspace ?? emptyWorkspace,
        loading: false,
        error: errorMessage(error),
      });
    }
  },

  setSettings: async (settings) => {
    try {
      const updated = await api.updateSettings(settings);
      const workspace = get().workspace;
      if (workspace) set({ workspace: { ...workspace, settings: updated } });
    } catch (error) {
      set({ error: errorMessage(error) });
      throw error;
    }
  },

  createWatchPost: async (request) => {
    const watchPost = await api.createWatchPost(request);
    const workspace = get().workspace;
    if (workspace) {
      set({
        workspace: {
          ...workspace,
          watchPosts: [...workspace.watchPosts, watchPost],
        },
      });
    }
    return watchPost;
  },

  updateWatchPost: async (id, request) => {
    const watchPost = await api.updateWatchPost(id, request);
    const workspace = get().workspace;
    if (workspace) {
      set({
        workspace: {
          ...workspace,
          watchPosts: workspace.watchPosts.map((item) =>
            item.id === id ? watchPost : item,
          ),
        },
      });
    }
    return watchPost;
  },

  deleteWatchPost: async (id) => {
    await api.deleteWatchPost(id);
    const workspace = get().workspace;
    if (workspace) {
      set({
        workspace: {
          ...workspace,
          watchPosts: workspace.watchPosts.filter((item) => item.id !== id),
        },
      });
    }
  },

  createRoute: async (request) => {
    const route = await api.createRoute(request);
    const workspace = get().workspace;
    if (workspace) {
      set({ workspace: { ...workspace, routes: [...workspace.routes, route] } });
    }
    return route;
  },

  updateRoute: async (id, request) => {
    const route = await api.updateRoute(id, request);
    const workspace = get().workspace;
    if (workspace) {
      set({
        workspace: {
          ...workspace,
          routes: workspace.routes.map((item) => (item.id === id ? route : item)),
        },
      });
    }
    return route;
  },

  deleteRoute: async (id) => {
    await api.deleteRoute(id);
    const workspace = get().workspace;
    if (workspace) {
      set({
        workspace: {
          ...workspace,
          routes: workspace.routes.filter((item) => item.id !== id),
        },
      });
    }
  },

  reorderRoutes: async (order) => {
    const routes = await api.reorderRoutes(order);
    const workspace = get().workspace;
    if (workspace) set({ workspace: { ...workspace, routes } });
  },
}));
