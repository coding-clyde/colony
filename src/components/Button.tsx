import type { ButtonHTMLAttributes, CSSProperties, ReactElement } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: boolean;
  iconOnly?: boolean;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  icon = false,
  iconOnly = false,
  style,
  ...props
}: ButtonProps): ReactElement {
  const compact = iconOnly || icon;

  const sizes: Record<NonNullable<ButtonProps["size"]>, CSSProperties> = {
    sm: { fontSize: "12px", padding: compact ? "4px" : "4px 10px", height: compact ? "28px" : undefined, width: compact ? "28px" : undefined },
    md: { fontSize: "14px", padding: compact ? "6px" : "6px 14px", height: compact ? "32px" : undefined, width: compact ? "32px" : undefined },
    lg: { fontSize: "15px", padding: compact ? "8px" : "8px 18px", height: compact ? "40px" : undefined, width: compact ? "40px" : undefined },
  };

  const variants: Record<NonNullable<ButtonProps["variant"]>, CSSProperties> = {
    primary: {
      backgroundColor: "var(--amber)",
      color: "var(--bg-deep)",
      border: "1px solid var(--amber)",
    },
    secondary: {
      backgroundColor: "var(--surface-raised)",
      color: "var(--text)",
      border: "1px solid var(--border)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--text-muted)",
      border: "1px solid transparent",
    },
  };

  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    borderRadius: "var(--radius-md)",
    fontFamily: "var(--font-ui)",
    cursor: "pointer",
    lineHeight: 1,
    transition: "background-color var(--duration-micro) var(--easing), color var(--duration-micro) var(--easing)",
    ...sizes[size],
    ...variants[variant],
    ...style,
  };

  return (
    <button type="button" style={base} {...props}>
      {children}
    </button>
  );
}
