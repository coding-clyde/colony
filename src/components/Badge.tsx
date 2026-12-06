import type { HTMLProps, ReactElement } from "react";

interface BadgeProps extends Omit<HTMLProps<HTMLSpanElement>, "size"> {
  variant?: "success" | "error" | "info" | "amber";
  size?: "sm" | "md";
}

export function Badge({
  children,
  variant = "info",
  size = "md",
  className,
  style,
  ...props
}: BadgeProps): ReactElement {
  const palette: Record<NonNullable<BadgeProps["variant"]>, { color: string; background: string; border: string }> = {
    success: { color: "var(--green)", background: "rgba(143,179,122,.15)", border: "rgba(143,179,122,.35)" },
    error: { color: "var(--red)", background: "rgba(224,138,120,.15)", border: "rgba(224,138,120,.35)" },
    info: { color: "var(--amber-strong)", background: "var(--amber-soft)", border: "rgba(233,162,59,.35)" },
    amber: { color: "var(--amber-strong)", background: "var(--amber-soft)", border: "rgba(233,162,59,.35)" },
  };

  const colors = palette[variant];

  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: size === "sm" ? "1px 6px" : "2px 8px",
        borderRadius: "999px",
        fontSize: size === "sm" ? "10px" : "11px",
        fontWeight: 600,
        letterSpacing: "0.02em",
        color: colors.color,
        backgroundColor: colors.background,
        border: `1px solid ${colors.border}`,
        ...style,
      }}
      {...props}
    >
      {children}
    </span>
  );
}
