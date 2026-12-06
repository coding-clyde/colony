/**
 * Inspector — propiedades de la ruta seleccionada.
 */
import { useEffect, useState } from "react";
import { useAppStore } from "@/store";
import { useWorkspaceStore } from "@/store/workspace";
import { Button } from "./Button";
import { Field } from "./Field";

export function Inspector() {
  const setIsInspectorOpen = useAppStore((state) => state.setInspectorOpen);
  const selectedRouteId = useAppStore((state) => state.selectedRouteId);
  const setSelectedRoute = useAppStore((state) => state.setSelectedRoute);

  const workspace = useWorkspaceStore((state) => state.workspace);
  const updateRoute = useWorkspaceStore((state) => state.updateRoute);
  const deleteRoute = useWorkspaceStore((state) => state.deleteRoute);

  const route = workspace?.routes.find((item) => item.id === selectedRouteId) ?? null;

  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [globs, setGlobs] = useState("");
  const [settleMs, setSettleMs] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!route) return;
    setName(route.name);
    setDesc(route.desc ?? "");
    setGlobs(route.globs.join(", "));
    setSettleMs(route.settleMs != null ? String(route.settleMs) : "");
    setError(null);
  }, [route?.id]);

  const save = async () => {
    if (!route) return;
    if (!name.trim()) {
      setError("Route name is required");
      return;
    }
    const settle = settleMs.trim() === "" ? null : Number(settleMs);
    if (settle !== null && (!Number.isFinite(settle) || settle < 0)) {
      setError("Settle time must be a positive number");
      return;
    }

    setSaving(true);
    setError(null);
    try {
      await updateRoute(route.id, {
        name: name.trim(),
        desc: desc.trim(),
        globs: globs
          .split(",")
          .map((glob) => glob.trim())
          .filter(Boolean),
        settleMs: settle,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!route) return;
    setSaving(true);
    setError(null);
    try {
      await deleteRoute(route.id);
      setSelectedRoute(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <aside
      style={{
        width: "340px",
        backgroundColor: "var(--surface)",
        borderLeft: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        transition: "width var(--duration-panel) var(--easing)",
      }}
    >
      <div
        style={{
          padding: "var(--space-4)",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h3
          style={{
            fontSize: "var(--text-body-sm)",
            color: "var(--text)",
            fontFamily: "var(--font-display)",
            margin: 0,
          }}
        >
          Inspector
        </h3>
        <Button
          variant="ghost"
          icon
          size="sm"
          onClick={() => setIsInspectorOpen(false)}
          aria-label="Close inspector"
        >
          ×
        </Button>
      </div>

      <div style={{ flex: 1, padding: "var(--space-4)", overflow: "auto" }}>
        {!route ? (
          <div style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "var(--text-body-sm)" }}>
            Select a route to edit its properties
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
            <Field label="Name">
              <input value={name} onChange={(event) => setName(event.target.value)} />
            </Field>
            <Field label="Description">
              <textarea
                value={desc}
                rows={3}
                onChange={(event) => setDesc(event.target.value)}
                style={{ resize: "vertical" }}
              />
            </Field>
            <Field label="Globs (comma separated)">
              <input value={globs} onChange={(event) => setGlobs(event.target.value)} />
            </Field>
            <Field label="Settle time (ms)">
              <input
                type="number"
                min={0}
                value={settleMs}
                onChange={(event) => setSettleMs(event.target.value)}
                placeholder="default"
              />
            </Field>
            {error && (
              <div style={{ color: "var(--red, #e5484d)", fontSize: "var(--text-body-sm)" }}>{error}</div>
            )}
          </div>
        )}
      </div>

      <div
        style={{
          borderTop: "1px solid var(--border)",
          padding: "var(--space-4)",
          display: "flex",
          gap: "var(--space-2)",
        }}
      >
        <Button variant="primary" size="sm" onClick={save} disabled={!route || saving}>
          {saving ? "Saving…" : "Apply"}
        </Button>
        <Button variant="secondary" size="sm" onClick={remove} disabled={!route || saving}>
          Delete
        </Button>
      </div>
    </aside>
  );
}
