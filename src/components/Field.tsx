import type { ReactNode } from "react";

interface FieldProps {
  label?: ReactNode;
  htmlFor?: string;
  className?: string;
  children?: ReactNode;
}

export function Field({ label, htmlFor, className, children }: FieldProps) {
  return (
    <div
      className={className}
      style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "12px" }}
    >
      {label && (
        <label
          htmlFor={htmlFor}
          style={{ fontFamily: "var(--font-ui)", fontSize: "12px", fontWeight: 500, color: "var(--text-muted)" }}
        >
          {label}
        </label>
      )}
      <div style={{ color: "var(--text)", fontSize: "14px" }}>{children}</div>
    </div>
  );
}
