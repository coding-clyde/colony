#![allow(dead_code)]
#[derive(Debug, serde::Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ColonyError {
    pub code: String,
    pub message: String,
    pub details: Option<serde_json::Value>,
}

pub type ColonyResult<T> = Result<T, ColonyError>;

/// Error codes para WatchPost
pub const WATCH_POST_DUPLICATE: &str = "WATCH_POST_DUPLICATE";
pub const WATCH_POST_NOT_FOUND: &str = "WATCH_POST_NOT_FOUND";

/// Error codes para Route
pub const ROUTE_NAME_EMPTY: &str = "ROUTE_NAME_EMPTY";
pub const NO_WATCHPOST_NODE: &str = "NO_WATCHPOST_NODE";
pub const WATCHPOST_NODE_MISMATCH: &str = "WATCHPOST_NODE_MISMATCH";
pub const ROUTE_NOT_FOUND: &str = "ROUTE_NOT_FOUND";
pub const ROUTE_NAME_DUPLICATE: &str = "ROUTE_NAME_DUPLICATE";
pub const CANNOT_CHANGE_WATCHPOST_NODE: &str = "CANNOT_CHANGE_WATCHPOST_NODE";

/// Error codes para validation
pub const INVALID_GLOB: &str = "INVALID_GLOB";
pub const INVALID_SETTLE_MS: &str = "INVALID_SETTLE_MS";
pub const NO_WORKER_TASK: &str = "NO_WORKER_TASK";
pub const MULTIPLE_MUTATIONS: &str = "MULTIPLE_MUTATIONS";
