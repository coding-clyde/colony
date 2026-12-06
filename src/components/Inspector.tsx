/**
 * Inspector - Panel derecho de inspección de propiedades
 * Drawer en móviles (< 1100px), panel fijo en escritorio (> 1100px)
 */
import { useAppStore } from "@/store";
import { Button } from "./Button";
import { Field } from "./Field";

export function Inspector() {
  const setIsInspectorOpen = useAppStore(state => state.setInspectorOpen);

  return (
    <aside style={{
      width: "340px",
      backgroundColor: "var(--surface)",
      borderLeft: "1px solid var(--border)",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      transition: "width var(--duration-panel) var(--easing)",
    }}>
      {/* Header */}
      <div style={{
        padding: "var(--space-4)",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <h3 style={{
          fontSize: "var(--text-body-sm)",
          color: "var(--text)",
          fontFamily: "var(--font-display)",
          margin: 0,
        }}>Inspector</h3>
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

      {/* Properties panel - empty for now */}
      <div style={{
        flex: 1,
        padding: "var(--space-4)",
        overflow: "auto",
      }}>
        <div style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "var(--text-body-sm)" }}>
          Select an item to inspect its properties
        </div>

        {/* Placeholder props when nothing selected */}
        <div style={{ marginTop: "var(--space-4)", opacity: 0.5 }}>
          <Field label="Name">-</Field>
          <Field label="Type">-</Field>
          <Field label="Status">-</Field>
        </div>
      </div>

      {/* Footer actions */}
      <div style={{
        borderTop: "1px solid var(--border)",
        padding: "var(--space-4)",
        display: "flex",
        gap: "var(--space-2)",
      }}>
        <Button variant="primary" size="sm">Apply</Button>
        <Button variant="secondary" size="sm">Clear</Button>
      </div>
    </aside>
  );
}
