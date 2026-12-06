/**
 * Sidebar - Panel lateral de navegación
 * Muestra el mark Colony, grupo "Projects" y ajustes/about
 */
import { useAppStore } from "@/store";
import { Button } from "./Button";
import { Badge } from "./Badge";

export function Sidebar() {
  const apps = useAppStore(state => state.apps);
  const setActiveApp = useAppStore(state => state.setActiveApp);
  const setSettingsOpen = useAppStore(state => state.setSettingsOpen);
  const setAboutOpen = useAppStore(state => state.setAboutOpen);

  return (
    <aside style={{
      width: "264px",
      backgroundColor: "var(--surface)",
      borderRight: "1px solid var(--border)",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      boxShadow: "var(--shadow-panel)",
    }}>
      {/* App header */}
      <div style={{
        padding: "var(--space-4)",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
      }}>
        <div style={{ fontSize: "var(--text-body-md)", color: "var(--text)", fontFamily: "var(--font-display)" }}>
          Colony
        </div>
        <Badge variant="info" size="sm">Beta</Badge>
      </div>

      {/* Projects group */}
      <div style={{
        flex: 1,
        padding: "var(--space-4)",
        overflow: "auto",
      }}>
        <h3 style={{
          fontSize: "var(--text-caption)",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "var(--text-faint)",
          marginBottom: "var(--space-4)",
        }}>Projects</h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {apps.map(app => (
            <button
              key={app.id}
              onClick={() => setActiveApp(app.id)}
              style={{
                padding: "var(--space-3) var(--space-4)",
                backgroundColor: app.isActive ? "var(--surface-hover)" : "transparent",
                color: app.isActive ? "var(--text)" : "var(--text-muted)",
                border: "none",
                borderRadius: "var(--radius-md)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "var(--space-3)",
                fontSize: "var(--text-body-sm)",
                textAlign: "left",
              }}
            >
              <span style={{ width: "24px", height: "24px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {/* Placeholder icon based on name hash */}
                <div style={{
                  width: "16px",
                  height: "16px",
                  borderRadius: "var(--radius-sm)",
                  background: app.isActive ? "var(--focus)" : "var(--amber)",
                  opacity: app.isActive ? 0.9 : 0.5,
                }} />
              </span>
              <span>{app.name}</span>
            </button>
          ))}
        </div>

        {apps.length === 0 && (
          <div style={{ padding: "var(--space-4)", textAlign: "center", color: "var(--text-muted)", fontSize: "var(--text-body-sm)" }}>
            No projects yet
          </div>
        )}
      </div>

      {/* App actions */}
      <div style={{
        borderTop: "1px solid var(--border)",
        padding: "var(--space-4)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-2)",
      }}>
        <Button
          variant="secondary"
          onClick={() => setSettingsOpen(true)}
          icon
          aria-label="Settings"
        >
          ⚙️
        </Button>

        <Button
          variant="ghost"
          onClick={() => setAboutOpen(true)}
          aria-label="About Colony"
        >
          ℹ️ About
        </Button>
      </div>
    </aside>
  );
}
