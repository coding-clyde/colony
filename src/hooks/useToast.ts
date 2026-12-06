/**
 * useToast - Hook simple para mostrar notificaciones temporales
 * Estado compartido a nivel de módulo (sin JSX: este archivo es .ts).
 */
import { useCallback, useSyncExternalStore } from "react";

export interface ToastMessage {
  id: string;
  message: string;
  type: "info" | "success" | "error" | "warning";
}

let toasts: ToastMessage[] = [];
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return toasts;
}

export function getToastBorderColor(type: ToastMessage["type"]) {
  return {
    info: "#f6c46a",
    success: "#8fb37a",
    error: "#e08a78",
    warning: "#e9a23b",
  }[type];
}

export function useToast() {
  const current = useSyncExternalStore(subscribe, getSnapshot);

  const removeToast = useCallback((id: string) => {
    toasts = toasts.filter((toast) => toast.id !== id);
    emit();
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastMessage["type"] = "info", duration = 3000) => {
      const id = Math.random().toString(36).slice(2);
      toasts = [...toasts, { id, message, type }];
      emit();

      if (duration > 0) {
        setTimeout(() => removeToast(id), duration);
      }

      return id;
    },
    [removeToast],
  );

  const clearAll = useCallback(() => {
    toasts = [];
    emit();
  }, []);

  return { toasts: current, removeToast, showToast, clearAll };
}
