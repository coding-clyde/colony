/**
 * Sidebar - Navegación principal: rutas, watch posts y acciones.
 */
import { useMemo, useState } from "react";
import { useAppStore } from "@/store";
import { useWorkspaceStore } from "@/store/workspace";
import { Button } from "./Button";
import { Badge } from "./Badge";
import { Dialog } from "./Dialog";
import { Field } from "./Field";

export function Sidebar() {
  const setSettingsOpen = useAppStore((state) => state.setSettingsOpen);
  const setAboutOpen = useAppStore((state) => state.setAboutOpen);
  const selectedRouteId = useAppStore((state) => state.selectedRouteId);
  const setSelectedRoute = useAppStore((state) => state.setSelectedRoute);

  const workspace = useWorkspaceStore((state) => state.workspace);
  const createRoute = useWorkspaceStore((state) => state.createRoute);

  const [isCreateOpen, setCreateOpen] = useState(false);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [globs, setGlobs] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const routes = workspace?.routes ?? [];
  const watchPosts = workspace?.watchPosts ?? [];

  const sortedRoutes = useMemo(
    () => [...routes].sort((a, b) => a.name.localeCompare(b.name)),
    [routes],
  );

  const submit = async () => {
    if (!name.trim()) {
      setError("Route name is required");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const route = await createRoute({
        name: name.trim(),
        desc: desc.trim() || undefined,
        globs: globs
          .split(",")
          .map((glob) => glob.trim())
          .filter(Boolean),
      });
      setSelectedRoute(route.id);
      setCreateOpen(false);
      setName("");
      setDesc("");
      setGlobs("");
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <aside
      style={{
        width: "264px",
        backgroundColor: "var(--surface)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        boxShadow: "var(--shadow-panel)",
      }}
    >
      <div
        style={{
          padding: "var(--space-4)",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: "var(--space-3)",
        }}
      >
        <div
          style={{
            fontSize: "var(--text-body-md)",
            color: "var(--text)",
            fontFamily: "var(--font-display)",
          }}
        >
          Colony
        </div>
        <Badge variant="info" size="sm">
          Beta
        </Badge>
      </div>

      <div style={{ flex: 1, padding: "var(--space-4)", overflow: "auto" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "var(--space-3)",
          }}
        >
          <h3
            style={{
              fontSize: "var(--text-caption)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--text-faint)",
              margin: 0,
            }}
          >
            Routes
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCreateOpen(true)}
            aria-label="New route"
          >
            +
          </Button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {sortedRoutes.map((route) => {
            const isActive = route.id === selectedRouteId;
            return (
              <button
                key={route.id}
                onClick={() => setSelectedRoute(route.id)}
                style={{
                  padding: "var(--space-3) var(--space-4)",
                  backgroundColor: isActive ? "var(--surface-hover)" : "transparent",
                  color: isActive ? "var(--text)" : "var(--text-muted)",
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
                <span
                  style={{
                    width: "16px",
                    height: "16px",
                    borderRadius: "var(--radius-sm)",
                    background: isActive ? "var(--focus)" : "var(--amber)",
                    opacity: isActive ? 0.9 : 0.5,
                  }}
                />
                <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {route.name}
                </span>
              </button>
            );
          })}
        </div>

        {sortedRoutes.length === 0 && (
          <div
            style={{
              padding: "var(--space-4)",
              textAlign: "center",
              color: "var(--text-muted)",
              fontSize: "var(--text-body-sm)",
            }}
          >
            No routes yet
          </div>
        )}

        <h3
          style={{
            fontSize: "var(--text-caption)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--text-faint)",
            margin: "var(--space-6) 0 var(--space-3)",
          }}
        >
          Watch posts
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {watchPosts.map((post) => (
            <div
              key={post.id}
              style={{
                padding: "var(--space-2) var(--space-4)",
                color: "var(--text-muted)",
                fontSize: "var(--text-body-sm)",
                display: "flex",
                alignItems: "center",
                gap: "var(--space-2)",
              }}
            >
              <span style={{ opacity: 0.6 }}>•</span>
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {post.title}
              </span>
            </div>
          ))}
          {watchPosts.length === 0 && (
            <div
              style={{
                padding: "var(--space-2) var(--space-4)",
                color: "var(--text-faint)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              None yet
            </div>
          )}
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid var(--border)",
          padding: "var(--space-4)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-2)",
        }}
      >
        <Button variant="secondary" onClick={() => setSettingsOpen(true)}>
          Settings
        </Button>
        <Button variant="ghost" onClick={() => setAboutOpen(true)}>
          About Colony
        </Button>
      </div>

      <Dialog
        isOpen={isCreateOpen}
        title="New route"
        onClose={() => setCreateOpen(false)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={submit} disabled={saving}>
              {saving ? "Creating…" : "Create route"}
            </Button>
          </>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          <Field label="Name">
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Invoices"
              autoFocus
            />
          </Field>
          <Field label="Description">
            <input
              value={desc}
              onChange={(event) => setDesc(event.target.value)}
              placeholder="Move invoice PDFs into the archive"
            />
          </Field>
          <Field label="Globs (comma separated)">
            <input
              value={globs}
              onChange={(event) => setGlobs(event.target.value)}
              placeholder="*.pdf, INV-*.pdf"
            />
          </Field>
          {error && <div style={{ color: "var(--danger, #e5484d)", fontSize: "var(--text-body-sm)" }}>{error}</div>}
        </div>
      </Dialog>
    </aside>
  );
}
