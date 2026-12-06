/**
 * CanvasPlaceholder - Empty state del workspace principal
 * Logo Colony, título y subtítulo, botón para crear nueva ruta
 */
import { useToast } from "@/hooks/useToast";
import { Button } from "./Button";

export function CanvasPlaceholder() {
  const { showToast } = useToast();

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100%",
      padding: "var(--space-8)",
      textAlign: "center",
      color: "var(--text-muted)",
      background: "var(--bg)",
    }}>
      <div style={{ marginBottom: "var(--space-5)" }}>
        {/* ColonyMark inline */}
        <svg width="96" height="96" viewBox="0 0 100 100" aria-label="Colony logo" role="img">
          <ellipse cx="50" cy="50" rx="32" ry="20" fill="none" stroke="var(--border)" strokeWidth="2" />
          <ellipse cx="50" cy="50" rx="26" ry="17" fill="none" stroke="var(--surface-hover)" strokeWidth="1" opacity="0.6" />
          <circle cx="62" cy="38" r="2" fill="var(--text)" />
          <line x1="65" y1="36" x2="72" y2="28" stroke="var(--text)" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
          <path d="M45 48 Q50 36 55 48 T70 48 L70 52 L55 52 Q50 64 45 52 Z" fill="none" stroke="var(--text)" strokeWidth="1.5" />
          <ellipse cx="63" cy="50" rx="7" ry="5" fill="none" stroke="var(--amber)" strokeWidth="1.5" opacity="0.9" />
          <path d="M48 52 L44 60 M52 52 L58 60 M56 52 L62 60" fill="none" stroke="var(--text-faint)" strokeWidth="1" opacity="0.5" />
        </svg>
      </div>

      <h1 style={{
        margin: "0 0 var(--space-3)",
        fontSize: "var(--text-heading-xl)",
        fontWeight: "500",
        color: "var(--text)",
        fontFamily: "var(--font-display)",
      }}>
        Build your first route
      </h1>

      <p style={{
        margin: "0 0 var(--space-6)",
        fontSize: "var(--text-body-md)",
        color: "var(--text-muted)",
      }}>
        Colony is a visual editor for file routes. Drag nodes, connect paths, manage your workflow.
      </p>

      <Button variant="primary" onClick={() => showToast("New route coming in phase 5", "info")}>
        New route
      </Button>
    </div>
  );
}
