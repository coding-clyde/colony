/**
 * Colony API client - IPC calls a Tauri Rust backend
 */
import { invoke } from "@tauri-apps/api/core";
import type { AppInfo } from "./api/types";

const api = {
  /** Ping the app - simple heartbeat for dev logging */
  ping: (): Promise<void> => {
    return invoke("ping");
  },

  /** Get application info from Rust side */
  appInfo: async (): Promise<AppInfo> => {
    try {
      const data = (await invoke("app_info")) as AppInfo;
      return data;
    } catch (error) {
      console.error("Failed to fetch app info:", error);
      throw error;
    }
  },
};

export default api;
export { api };
