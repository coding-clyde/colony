/**
 * AppShell - Layout principal de la aplicación
 * Sidebar 264px | main (topbar + workspace) | inspector 340px
 */
import { TopBar } from "./TopBar";
import { Sidebar } from "./Sidebar";
import { Inspector } from "./Inspector";
import { Toast } from "./Toast";
import { CanvasPlaceholder } from "./CanvasPlaceholder";
import { useAppStore } from "@/store";

export function AppShell() {
  const isInspectorOpen = useAppStore(state => state.isInspectorOpen);

  return (
    <div style={{ display: "flex", height: "100%", width: "100%" }}>
      <Sidebar />

      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        <TopBar />

        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          <section
            style={{
              flex: 1,
              minWidth: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "var(--bg)",
            }}
          >
            <CanvasPlaceholder />
          </section>

          {isInspectorOpen && (
            <aside
              style={{
                flexShrink: 0,
                display: "flex",
                transition: "width var(--duration-panel) var(--easing)",
              }}
            >
              <Inspector />
            </aside>
          )}
        </div>
      </main>

      <Toast />
    </div>
  );
}
