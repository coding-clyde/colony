mod commands;
mod domain;
mod error;
mod persistence;
mod runtime;

use crate::domain::Workspace;
use crate::error::ColonyResult;
use crate::persistence::WorkspaceService;
use std::path::PathBuf;
use std::sync::RwLock;

pub struct AppState {
    workspace: RwLock<Workspace>,
    pub runtime: runtime::RuntimeStateService,
    pub data_dir: PathBuf,
}

impl AppState {
    pub fn new(data_dir: PathBuf, workspace: Workspace) -> Self {
        Self {
            workspace: RwLock::new(workspace),
            runtime: runtime::RuntimeStateService::default(),
            data_dir,
        }
    }

    pub fn snapshot(&self) -> Workspace {
        self.workspace
            .read()
            .expect("workspace lock poisoned")
            .clone()
    }

    pub fn service(&self) -> WorkspaceService {
        WorkspaceService::new(self.data_dir.clone())
    }

    /// Persiste y reemplaza el workspace en memoria.
    pub fn replace(&self, workspace: Workspace) -> ColonyResult<()> {
        self.service().save(&workspace)?;
        *self.workspace.write().expect("workspace lock poisoned") = workspace;
        Ok(())
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            use tauri::Manager;

            let data_dir = app
                .path()
                .app_data_dir()
                .expect("Cannot resolve app data dir");

            let (workspace, warnings) = WorkspaceService::new(data_dir.clone())
                .load()
                .expect("Cannot load workspace");
            for warning in warnings {
                eprintln!("[colony] workspace: {}", warning);
            }

            app.manage(AppState::new(data_dir, workspace));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::ping,
            commands::app_info,
            commands::load_workspace,
            commands::get_app_data_dir,
            commands::open_data_folder,
            commands::get_settings,
            commands::update_settings,
            commands::get_all_watch_posts,
            commands::get_watch_post,
            commands::create_watch_post,
            commands::update_watch_post,
            commands::delete_watch_post,
            commands::get_all_routes,
            commands::get_route,
            commands::get_route_by_name,
            commands::create_route,
            commands::update_route,
            commands::delete_route,
            commands::reorder_routes,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
