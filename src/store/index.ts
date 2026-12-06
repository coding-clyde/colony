/**
 * Colony app store - Estado de la aplicación (sin Jotai, reactivo vía useSyncExternalStore)
 */
import { useSyncExternalStore } from "react";

export interface AppApp {
  id: string;
  name: string;
  isActive: boolean;
}

export interface AppState {
  apps: AppApp[];
  activeAppId: string | null;
  theme: "dark" | "light";
  isSettingsOpen: boolean;
  isAboutOpen: boolean;
  isInspectorOpen: boolean;
  selectedRouteId: string | null;
  toggleTheme: () => void;
  setApps: (apps: AppApp[]) => void;
  setActiveApp: (id: string) => void;
  setSettingsOpen: (value?: boolean) => void;
  setAboutOpen: (value?: boolean) => void;
  setInspectorOpen: (value?: boolean) => void;
  setSelectedRoute: (id: string | null) => void;
}

const initialApps: AppApp[] = [{ id: "proj-1", name: "Route Project", isActive: true }];

let state: AppState = {
  apps: initialApps,
  activeAppId: "proj-1",
  theme: "dark",
  isSettingsOpen: false,
  isAboutOpen: false,
  isInspectorOpen: true,
  selectedRouteId: null,
  toggleTheme: () => setState({ theme: state.theme === "dark" ? "light" : "dark" }),
  setApps: (apps) => setState({ apps }),
  setActiveApp: (id) =>
    setState({
      activeAppId: id,
      apps: state.apps.map((app) => ({ ...app, isActive: app.id === id })),
    }),
  setSettingsOpen: (value) => setState({ isSettingsOpen: value ?? !state.isSettingsOpen }),
  setAboutOpen: (value) => setState({ isAboutOpen: value ?? !state.isAboutOpen }),
  setInspectorOpen: (value) => setState({ isInspectorOpen: value ?? !state.isInspectorOpen }),
  setSelectedRoute: (id) => setState({ selectedRouteId: id, isInspectorOpen: id !== null }),
};

const listeners = new Set<() => void>();

function setState(patch: Partial<AppState>) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return state;
}

export function useAppStore<T = AppState>(selector?: (snapshot: AppState) => T): T {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot);
  return selector ? selector(snapshot) : (snapshot as unknown as T);
}
