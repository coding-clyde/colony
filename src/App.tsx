import { useEffect, useState } from "react";
import { useAppStore } from "./store";
import { useWorkspaceStore } from "./store/workspace";
import { AppShell } from "./components/AppShell";
import api from "./api";

function App() {
  const state = useAppStore();
  const loadWorkspace = useWorkspaceStore((store) => store.load);
  const [appInfo, setAppInfo] = useState<null | { productName: string; version: string }>(null);

  useEffect(() => {
    loadWorkspace();
  }, [loadWorkspace]);

  useEffect(() => {
    const init = async () => {
      try {
        const info = await api.appInfo();
        setAppInfo({ productName: info.productName, version: info.version });
      } catch (error) {
        console.error("Failed to load app info:", error);
      }

      if (import.meta.env.DEV) {
        try {
          await api.ping();
          console.log("%c Colony ping: OK", "color: #e9a23b; font-weight: bold;");
        } catch {
          // Ignore ping errors in dev
        }
      }
    };

    init();
  }, []);

  return (
    <div data-theme={state.theme} style={{ width: "100vw", height: "100vh" }}>
      <AppShell />
      {appInfo && import.meta.env.DEV && (
        <div style={{
          position: "fixed",
          bottom: 16,
          left: 16,
          background: "#211913",
          border: "1px solid #3d2f22",
          borderRadius: 10,
          padding: "8px 12px",
          fontSize: 12,
          color: "#c4b29a",
          zIndex: 9999,
        }}>
          <div><strong>Colony</strong> v{appInfo.version}</div>
          <div style={{ opacity: 0.7 }}>{appInfo.productName}</div>
        </div>
      )}
    </div>
  );
}

export default App;
