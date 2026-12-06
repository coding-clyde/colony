use crate::domain::Workspace;
use crate::error::ColonyError;
use std::path::PathBuf;

/// Archivo del workspace principal
pub const WORKSPACE_FILE: &str = "workspace.json";
/// Archivo de settings
pub const SETTINGS_FILE: &str = "settings.json";

/// Servicio para cargar/guardar el workspace desde una carpeta de datos.
#[derive(Clone)]
pub struct WorkspaceService {
    root: PathBuf,
}

impl WorkspaceService {
    pub fn new(root: PathBuf) -> Self {
        Self { root }
    }

    pub fn root(&self) -> &PathBuf {
        &self.root
    }

    /// Carga el workspace del disco (o devuelve uno por defecto).
    pub fn load(&self) -> Result<(Workspace, Vec<String>), ColonyError> {
        let mut warnings = Vec::new();

        std::fs::create_dir_all(&self.root).map_err(|e| ColonyError {
            code: "CREATE_DIRS_FAILED".to_string(),
            message: format!("Cannot create data directories: {}", e),
            details: None,
        })?;

        let workspace_path = self.root.join(WORKSPACE_FILE);
        let settings_path = self.root.join(SETTINGS_FILE);

        let mut workspace = match std::fs::read_to_string(&workspace_path) {
            Ok(raw) => match serde_json::from_str::<Workspace>(&raw) {
                Ok(ws) => ws,
                Err(_) => {
                    warnings.push("workspace.json is not valid JSON; using defaults".to_string());
                    Workspace::default()
                }
            },
            Err(_) => Workspace::default(),
        };

        // Settings en archivo aparte tienen prioridad si existen.
        if let Ok(raw) = std::fs::read_to_string(&settings_path) {
            match serde_json::from_str(&raw) {
                Ok(settings) => workspace.settings = settings,
                Err(_) => {
                    warnings.push("settings.json is not valid JSON; using defaults".to_string())
                }
            }
        }

        Ok((workspace, warnings))
    }

    /// Guarda el workspace completo y sus settings.
    pub fn save(&self, workspace: &Workspace) -> Result<(), ColonyError> {
        std::fs::create_dir_all(&self.root).map_err(|e| ColonyError {
            code: "CREATE_DIRS_FAILED".to_string(),
            message: format!("Cannot create data directories: {}", e),
            details: None,
        })?;

        crate::persistence::write_json_atomic(&self.root.join(WORKSPACE_FILE), workspace).map_err(
            |e| ColonyError {
                code: "WRITE_FAILED".to_string(),
                message: format!("Failed to write workspace: {}", e),
                details: None,
            },
        )?;

        crate::persistence::write_json_atomic(&self.root.join(SETTINGS_FILE), &workspace.settings)
            .map_err(|e| ColonyError {
                code: "WRITE_FAILED".to_string(),
                message: format!("Failed to write settings: {}", e),
                details: None,
            })?;

        Ok(())
    }
}

impl Default for WorkspaceService {
    fn default() -> Self {
        Self::new(PathBuf::from("."))
    }
}
