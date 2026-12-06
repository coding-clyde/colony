/**
 * CanvasPlaceholder - Vista del workspace principal.
 * Muestra la ruta seleccionada o el estado vacío.
 */
import type { CSSProperties } from "react";
import { useAppStore } from "@/store";
import { useWorkspaceStore } from "@/store/workspace";
import { Badge } from "./Badge";
import { Button } from "./Button";

export function CanvasPlaceholder() {
  const selectedRouteId = useAppStore((state) => state.selectedRouteId);
  const setSelectedRoute = useAppStore((state) => state.setSelectedRoute);
  const workspace = useWorkspaceStore((state) => state.workspace);
  const loading = useWorkspaceStore((state) => state.loading);

  const routes = workspace?.routes ?? [];
  const route = routes.find((item) => item.id === selectedRouteId) ?? null;

  if (loading && !workspace) {
    return (
      <div style={{ color: "var(--text-muted)", fontSize: "var(--text-body-sm)" }}>
        Loading workspace…
      </div>
    );
  }

  if (!workspace || routes.length === 0) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: "var(--space-8)",
          textAlign: "center",
          color: "var(--text-muted)",
          background: "var(--bg)",
        }}
      >
        <svg width="96" height="96" viewBox="0 0 100 100" aria-label="Colony logo" role="img">
          <ellipse cx="50" cy="50" rx="32" ry="20" fill="none" stroke="var(--border)" strokeWidth="2" />
          <ellipse cx="50" cy="50" rx="26" ry="17" fill="none" stroke="var(--surface-hover)" strokeWidth="1" opacity="0.6" />
          <circle cx="62" cy="38" r="2" fill="var(--text)" />
          <line x1="65" y1="36" x2="72" y2="28" stroke="var(--text)" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
          <path d="M45 48 Q50 36 55 48 T70 48 L70 52 L55 52 Q50 64 45 52 Z" fill="none" stroke="var(--text)" strokeWidth="1.5" />
          <ellipse cx="63" cy="50" rx="7" ry="5" fill="none" stroke="var(--amber)" strokeWidth="1.5" opacity="0.9" />
        </svg>
        <h1
          style={{
            margin: "var(--space-5) 0 var(--space-3)",
            fontSize: "var(--text-heading-xl)",
            fontWeight: "500",
            color: "var(--text)",
            fontFamily: "var(--font-display)",
          }}
        >
          Build your first route
        </h1>
        <p style={{ margin: "0 0 var(--space-6)", fontSize: "var(--text-body-md)", color: "var(--text-muted)" }}>
          Colony is a visual editor for file routes. Create a route from the sidebar to get started.
        </p>
        <div style={{ fontSize: "var(--text-body-sm)", color: "var(--text-faint)" }}>
          Routes · Globs · Watch posts
        </div>
      </div>
    );
  }

  if (!route) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "var(--space-4)",
          height: "100%",
          padding: "var(--space-8)",
          color: "var(--text-muted)",
        }}
      >
        <div style={{ fontSize: "var(--text-body-md)" }}>Select a route to inspect it</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)", justifyContent: "center" }}>
          {routes.map((item) => (
            <Button key={item.id} variant="secondary" size="sm" onClick={() => setSelectedRoute(item.id)}>
              {item.name}
            </Button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "auto",
        padding: "var(--space-8)",
        background: "var(--bg)",
      }}
    >
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", marginBottom: "var(--space-3)" }}>
          <h1
            style={{
              margin: 0,
              fontSize: "var(--text-heading-xl)",
              fontWeight: "500",
              fontFamily: "var(--font-display)",
              color: "var(--text)",
            }}
          >
            {route.name}
          </h1>
          <Badge variant={route.globs.length > 0 ? "success" : "error"} size="sm">
            {route.globs.length > 0 ? `${route.globs.length} globs` : "no globs"}
          </Badge>
        </div>

        <p style={{ margin: "0 0 var(--space-6)", color: "var(--text-muted)", fontSize: "var(--text-body-md)" }}>
          {route.desc || "No description yet."}
        </p>

        <section style={{ marginBottom: "var(--space-6)" }}>
          <h2
            style={{
              fontSize: "var(--text-caption)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--text-faint)",
              marginBottom: "var(--space-3)",
            }}
          >
            File globs
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
            {route.globs.map((glob) => (
              <code
                key={glob}
                style={{
                  padding: "4px 8px",
                  borderRadius: "var(--radius-sm)",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  color: "var(--text)",
                  fontSize: "var(--text-body-sm)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                {glob}
              </code>
            ))}
            {route.globs.length === 0 && (
              <span style={{ color: "var(--text-faint)", fontSize: "var(--text-body-sm)" }}>No globs configured</span>
            )}
          </div>
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "var(--space-4)",
          }}
        >
          <div style={cardStyle}>
            <div style={cardLabelStyle}>Settle time</div>
            <div style={cardValueStyle}>
              {route.settleMs != null ? `${route.settleMs} ms` : "default"}
            </div>
          </div>
          <div style={cardStyle}>
            <div style={cardLabelStyle}>Watch post</div>
            <div style={cardValueStyle}>{route.node ? "linked" : "none"}</div>
          </div>
          <div style={cardStyle}>
            <div style={cardLabelStyle}>Updated</div>
            <div style={cardValueStyle}>{new Date(route.updatedAt).toLocaleDateString()}</div>
          </div>
        </section>
      </div>
    </div>
  );
}

const cardStyle: CSSProperties = {
  padding: "var(--space-4)",
  borderRadius: "var(--radius-lg)",
  background: "var(--surface)",
  border: "1px solid var(--border)",
};

const cardLabelStyle: CSSProperties = {
  fontSize: "var(--text-caption)",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: "var(--text-faint)",
  marginBottom: "var(--space-2)",
};

const cardValueStyle: CSSProperties = {
  fontSize: "var(--text-body-md)",
  color: "var(--text)",
};
