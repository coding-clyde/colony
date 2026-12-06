use crate::AppState;
use crate::domain::route::{RouteCreateRequest, RouteUpdateRequest};
use crate::domain::{Route, Settings, WatchPost, Workspace};
use crate::error::{ColonyError, ColonyResult};
use chrono::Timelike;
use tauri::{Manager, State};

fn not_found(code: &str, message: String) -> ColonyError {
    ColonyError {
        code: code.to_string(),
        message,
        details: None,
    }
}

fn now_rfc3339() -> String {
    chrono::Utc::now().with_nanosecond(0).unwrap().to_rfc3339()
}

/// Comandos simples
#[tauri::command]
pub fn ping() -> &'static str {
    "pong"
}

#[derive(serde::Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AppInfo {
    pub product_name: String,
    pub version: String,
    pub tauri_version: String,
    pub rust_version: String,
}

#[tauri::command]
pub fn app_info(app: tauri::AppHandle) -> ColonyResult<AppInfo> {
    let package_info = app.package_info();
    let rust_version = std::process::Command::new("rustc")
        .arg("--version")
        .output()
        .ok()
        .and_then(|output| String::from_utf8(output.stdout).ok())
        .map(|version| version.trim().to_string())
        .unwrap_or_else(|| "unknown".to_string());

    Ok(AppInfo {
        product_name: package_info.name.clone(),
        version: package_info.version.to_string(),
        tauri_version: tauri::VERSION.to_string(),
        rust_version,
    })
}

#[tauri::command]
pub fn load_workspace(state: State<'_, AppState>) -> ColonyResult<Workspace> {
    Ok(state.snapshot())
}

#[tauri::command]
pub fn get_app_data_dir(app: tauri::AppHandle) -> ColonyResult<String> {
    let dir = app.path().app_data_dir().map_err(|e| ColonyError {
        code: "APP_DATA_DIR_FAILED".to_string(),
        message: format!("Cannot resolve app data dir: {}", e),
        details: None,
    })?;
    Ok(dir.to_string_lossy().to_string())
}

#[tauri::command]
pub fn open_data_folder(state: State<'_, AppState>) -> ColonyResult<()> {
    let path = state.data_dir.clone();
    std::fs::create_dir_all(&path).ok();

    #[cfg(target_os = "linux")]
    let result = std::process::Command::new("xdg-open").arg(&path).spawn();
    #[cfg(target_os = "macos")]
    let result = std::process::Command::new("open").arg(&path).spawn();
    #[cfg(target_os = "windows")]
    let result = std::process::Command::new("explorer").arg(&path).spawn();

    result.map(|_| ()).map_err(|e| ColonyError {
        code: "OPEN_FOLDER_FAILED".to_string(),
        message: format!("Cannot open data folder: {}", e),
        details: None,
    })
}

/// Settings
#[tauri::command]
pub fn get_settings(state: State<'_, AppState>) -> ColonyResult<Settings> {
    Ok(state.snapshot().settings)
}

#[tauri::command]
pub fn update_settings(state: State<'_, AppState>, settings: Settings) -> ColonyResult<Settings> {
    let mut ws = state.snapshot();
    ws.settings = settings.clone();
    state.replace(ws)?;
    Ok(settings)
}

/// Watch posts
#[tauri::command]
pub fn get_all_watch_posts(state: State<'_, AppState>) -> ColonyResult<Vec<WatchPost>> {
    Ok(state.snapshot().watch_posts)
}

#[tauri::command]
pub fn get_watch_post(state: State<'_, AppState>, id: String) -> ColonyResult<WatchPost> {
    state
        .snapshot()
        .watch_posts
        .into_iter()
        .find(|w| w.id.eq_ignore_ascii_case(&id))
        .ok_or_else(|| {
            not_found(
                "WATCH_POST_NOT_FOUND",
                format!("Watch post '{}' not found", id),
            )
        })
}

#[tauri::command]
pub fn create_watch_post(
    state: State<'_, AppState>,
    request: crate::domain::watch_post::WatchPostCreateRequest,
) -> ColonyResult<WatchPost> {
    let mut ws = state.snapshot();

    if ws
        .watch_posts
        .iter()
        .any(|w| w.id.eq_ignore_ascii_case(&request.id))
    {
        return Err(ColonyError {
            code: crate::error::WATCH_POST_DUPLICATE.to_string(),
            message: format!("Watch post '{}' already exists", request.id),
            details: None,
        });
    }

    let now = now_rfc3339();
    let watch_post = WatchPost {
        id: request.id,
        title: request.title.unwrap_or_else(|| "New Node".to_string()),
        desc: request.desc.unwrap_or_default(),
        icon: request.icon,
        path: Some(request.path),
        this_route: request.this_route,
        nodes: Vec::new(),
        created_at: now.clone(),
        updated_at: now,
        pinned: request.pinned.unwrap_or(false),
        archived: false,
    };

    ws.watch_posts.push(watch_post.clone());
    state.replace(ws)?;
    Ok(watch_post)
}

#[tauri::command]
pub fn update_watch_post(
    state: State<'_, AppState>,
    id: String,
    request: crate::domain::watch_post::WatchPostUpdateRequest,
) -> ColonyResult<WatchPost> {
    let mut ws = state.snapshot();
    let index = ws
        .watch_posts
        .iter()
        .position(|w| w.id.eq_ignore_ascii_case(&id))
        .ok_or_else(|| {
            not_found(
                "WATCH_POST_NOT_FOUND",
                format!("Watch post '{}' not found", id),
            )
        })?;

    {
        let wp = &mut ws.watch_posts[index];
        if let Some(title) = request.title {
            wp.title = title;
        }
        if let Some(desc) = request.desc {
            wp.desc = desc;
        }
        if let Some(icon) = request.icon {
            wp.icon = icon;
        }
        if let Some(path) = request.path {
            wp.path = Some(path);
        }
        if let Some(this_route) = request.this_route {
            wp.this_route = this_route;
        }
        if let Some(nodes) = request.nodes {
            wp.nodes = nodes;
        }
        if let Some(pinned) = request.pinned {
            wp.pinned = pinned;
        }
        if let Some(archived) = request.archived {
            wp.archived = archived;
        }
        wp.updated_at = now_rfc3339();
    }

    let updated = ws.watch_posts[index].clone();
    state.replace(ws)?;
    Ok(updated)
}

#[tauri::command]
pub fn delete_watch_post(state: State<'_, AppState>, id: String) -> ColonyResult<()> {
    let mut ws = state.snapshot();
    let before = ws.watch_posts.len();
    ws.watch_posts.retain(|w| !w.id.eq_ignore_ascii_case(&id));
    if ws.watch_posts.len() == before {
        return Err(not_found(
            "WATCH_POST_NOT_FOUND",
            format!("Watch post '{}' not found", id),
        ));
    }
    state.replace(ws)
}

/// Routes
#[tauri::command]
pub fn get_all_routes(state: State<'_, AppState>) -> ColonyResult<Vec<Route>> {
    Ok(state.snapshot().routes)
}

#[tauri::command]
pub fn get_route(state: State<'_, AppState>, id: String) -> ColonyResult<Route> {
    state
        .snapshot()
        .routes
        .into_iter()
        .find(|r| r.id.eq_ignore_ascii_case(&id))
        .ok_or_else(|| {
            not_found(
                crate::error::ROUTE_NOT_FOUND,
                format!("Route '{}' not found", id),
            )
        })
}

#[tauri::command]
pub fn get_route_by_name(state: State<'_, AppState>, name: String) -> ColonyResult<Route> {
    state
        .snapshot()
        .routes
        .into_iter()
        .find(|r| r.name.eq_ignore_ascii_case(&name))
        .ok_or_else(|| {
            not_found(
                crate::error::ROUTE_NOT_FOUND,
                format!("Route '{}' not found", name),
            )
        })
}

#[tauri::command]
pub fn create_route(
    state: State<'_, AppState>,
    request: RouteCreateRequest,
) -> ColonyResult<Route> {
    if request.name.trim().is_empty() {
        return Err(ColonyError {
            code: crate::error::ROUTE_NAME_EMPTY.to_string(),
            message: "Route name cannot be empty".to_string(),
            details: None,
        });
    }

    if let Some(globs) = &request.globs {
        for glob in globs {
            crate::domain::validation::validate_glob_string(glob).map_err(|message| {
                ColonyError {
                    code: crate::error::INVALID_GLOB.to_string(),
                    message,
                    details: None,
                }
            })?;
        }
    }

    if let Some(settle_ms) = request.settle_ms {
        crate::domain::validation::validate_settle_ms(settle_ms).map_err(|message| {
            ColonyError {
                code: crate::error::INVALID_SETTLE_MS.to_string(),
                message,
                details: None,
            }
        })?;
    }

    let mut ws = state.snapshot();
    if ws
        .routes
        .iter()
        .any(|r| r.name.eq_ignore_ascii_case(&request.name))
    {
        return Err(ColonyError {
            code: crate::error::ROUTE_NAME_DUPLICATE.to_string(),
            message: format!("Route '{}' already exists", request.name),
            details: None,
        });
    }

    let now = now_rfc3339();
    let route = Route {
        id: uuid::Uuid::new_v4().to_string(),
        name: request.name,
        desc: request.desc,
        icon: request.icon,
        node: request.node,
        globs: request.globs.unwrap_or_default(),
        settle_ms: request.settle_ms,
        created_at: now.clone(),
        updated_at: now,
    };

    ws.routes.push(route.clone());
    state.replace(ws)?;
    Ok(route)
}

#[tauri::command]
pub fn update_route(
    state: State<'_, AppState>,
    id: String,
    request: RouteUpdateRequest,
) -> ColonyResult<Route> {
    let mut ws = state.snapshot();
    let index = ws
        .routes
        .iter()
        .position(|r| r.id.eq_ignore_ascii_case(&id))
        .ok_or_else(|| {
            not_found(
                crate::error::ROUTE_NOT_FOUND,
                format!("Route '{}' not found", id),
            )
        })?;

    if let Some(name) = &request.name {
        if name.trim().is_empty() {
            return Err(ColonyError {
                code: crate::error::ROUTE_NAME_EMPTY.to_string(),
                message: "Route name cannot be empty".to_string(),
                details: None,
            });
        }
        if ws
            .routes
            .iter()
            .any(|r| r.id != ws.routes[index].id && r.name.eq_ignore_ascii_case(name))
        {
            return Err(ColonyError {
                code: crate::error::ROUTE_NAME_DUPLICATE.to_string(),
                message: format!("Route '{}' already exists", name),
                details: None,
            });
        }
    }

    {
        let route = &mut ws.routes[index];
        if let Some(name) = request.name {
            route.name = name;
        }
        if let Some(desc) = request.desc {
            route.desc = Some(desc);
        }
        if let Some(icon) = request.icon {
            route.icon = icon;
        }
        if let Some(node) = request.node {
            route.node = node;
        }
        if let Some(globs) = request.globs {
            route.globs = globs;
        }
        if let Some(settle_ms) = request.settle_ms {
            route.settle_ms = settle_ms;
        }
        route.updated_at = now_rfc3339();
    }

    let updated = ws.routes[index].clone();
    state.replace(ws)?;
    Ok(updated)
}

#[tauri::command]
pub fn delete_route(state: State<'_, AppState>, id: String) -> ColonyResult<()> {
    let mut ws = state.snapshot();
    let before = ws.routes.len();
    ws.routes.retain(|r| !r.id.eq_ignore_ascii_case(&id));
    if ws.routes.len() == before {
        return Err(not_found(
            crate::error::ROUTE_NOT_FOUND,
            format!("Route '{}' not found", id),
        ));
    }
    state.replace(ws)
}

#[tauri::command]
pub fn reorder_routes(state: State<'_, AppState>, order: Vec<String>) -> ColonyResult<Vec<Route>> {
    let mut ws = state.snapshot();
    let mut reordered = Vec::with_capacity(ws.routes.len());

    for name in &order {
        let route = ws
            .routes
            .iter()
            .find(|r| r.name.eq_ignore_ascii_case(name))
            .cloned()
            .ok_or_else(|| {
                not_found(
                    crate::error::ROUTE_NOT_FOUND,
                    format!("Route '{}' not found", name),
                )
            })?;
        reordered.push(route);
    }

    // Preservar rutas no incluidas en `order`
    for route in ws.routes.drain(..) {
        if !reordered.iter().any(|r| r.id == route.id) {
            reordered.push(route);
        }
    }

    ws.routes = reordered;
    let result = ws.routes.clone();
    state.replace(ws)?;
    Ok(result)
}
