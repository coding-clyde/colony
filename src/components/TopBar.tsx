/**
 * TopBar - Barra superior con título, controles de tema y búsqueda
 */
import { useAppStore } from "@/store";
import { useWorkspaceStore } from "@/store/workspace";
import { Button } from "./Button";

export function TopBar() {
  const theme = useAppStore(state => state.theme);
  const toggleTheme = useAppStore(state => state.toggleTheme);
  const workspace = useWorkspaceStore(state => state.workspace);
  const routeCount = workspace?.routes.length ?? 0;
  const watchPostCount = workspace?.watchPosts.length ?? 0;

  return (
    <header style={{
      height: "56px",
      backgroundColor: "var(--surface)",
      borderBottom: "1px solid var(--border)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 var(--space-4)",
    }}>
      {/* Left: App title */}
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
        <div style={{ fontSize: "var(--text-body-md)", color: "var(--text)", fontFamily: "var(--font-display)" }}>
          Colony
        </div>
        <span style={{
          width: "1px",
          height: "16px",
          backgroundColor: "var(--border)",
        }} />
        <div style={{ fontSize: "var(--text-body-sm)", color: "var(--text-muted)" }}>
          {routeCount} {routeCount === 1 ? "route" : "routes"} · {watchPostCount} watch{" "}
          {watchPostCount === 1 ? "post" : "posts"}
        </div>
      </div>

      {/* Right: Controls */}
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
        {/* Theme toggle */}
        <Button
          variant="ghost"
          icon
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          title={`Toggle ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </Button>

        {/* Search placeholder (empty for now) */}
        <div style={{
          width: "160px",
          height: "32px",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-md)",
          backgroundColor: "var(--surface-hover)",
          display: "flex",
          alignItems: "center",
          paddingLeft: "var(--space-3)",
          color: "var(--text-muted)",
          fontSize: "var(--text-body-sm)",
        }}>
          Search...
        </div>
      </div>
    </header>
  );
}
