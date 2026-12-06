/**
 * Colony API types - Tipos para IPC Tauri
 */

/** Result of an IPC call that may return data or error */
export interface ApiResponse<T = unknown> {
  data?: T;
  error?: ColonyError;
}

export type AppInfo = {
  productName: string;
  version: string;
  tauriVersion: string;
  rustVersion: string;
};

export type ColonyError = {
  message: string;
  details?: string;
  code?: string;
};
