/**
 * Toast - Componente contenedor de notificaciones
 */
import { getToastBorderColor, useToast } from "@/hooks/useToast";

export function Toast() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div style={{
      position: "fixed",
      bottom: "16px",
      right: "16px",
      zIndex: 1000,
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    }}>
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="alert"
          style={{
            width: "340px",
            padding: "8px 16px",
            backgroundColor: "var(--surface)",
            borderRadius: "var(--radius-md)",
            boxShadow: "var(--shadow-panel)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderLeftWidth: "4px",
            borderLeftStyle: "solid",
            borderLeftColor: getToastBorderColor(toast.type),
          }}
        >
          <span style={{ fontSize: "var(--text-body-sm)", color: "var(--text)" }}>
            {toast.message}
          </span>
          <button
            onClick={() => removeToast(toast.id)}
            aria-label="Close toast"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "4px",
              marginLeft: "var(--space-2)",
              color: "var(--text-faint)",
            }}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
