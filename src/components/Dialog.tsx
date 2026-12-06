import type { ReactNode } from "react";

interface DialogProps {
  isOpen: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
  actions?: ReactNode;
}

export function Dialog({ isOpen, title, children, onClose, actions }: DialogProps) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        onClick={onClose}
        style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.6)" }}
      />
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "440px",
          padding: "24px",
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-panel)",
        }}
      >
        <h2 style={{ margin: "0 0 16px", fontFamily: "var(--font-display)", fontSize: "24px", color: "var(--text)" }}>
          {title}
        </h2>
        <div style={{ marginBottom: "24px", color: "var(--text-muted)" }}>{children}</div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}>{actions}</div>
      </div>
    </div>
  );
}
