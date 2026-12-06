use serde::{Deserialize, Serialize};
use std::path::PathBuf;

use crate::domain::route::RouteNode;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct WatchPost {
    pub id: String,
    pub title: String,
    pub desc: String,
    pub icon: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub path: Option<PathBuf>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub this_route: Option<String>,
    pub nodes: Vec<RouteNode>,
    pub created_at: String,
    pub updated_at: String,
    pub pinned: bool,
    pub archived: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct WatchPostCreateRequest {
    pub id: String,
    pub title: Option<String>,
    pub desc: Option<String>,
    pub icon: Option<String>,
    pub path: PathBuf,
    pub this_route: Option<String>,
    pub pinned: Option<bool>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct WatchPostUpdateRequest {
    pub title: Option<String>,
    pub desc: Option<String>,
    pub icon: Option<Option<String>>,
    pub path: Option<PathBuf>,
    pub this_route: Option<Option<String>>,
    pub nodes: Option<Vec<RouteNode>>,
    pub pinned: Option<bool>,
    pub archived: Option<bool>,
}

impl WatchPost {
    pub fn new(id: String, title: String, path: PathBuf) -> Self {
        let now = chrono::Utc::now();

        Self {
            id,
            title,
            desc: String::new(),
            icon: None,
            path: Some(path),
            this_route: None,
            nodes: Vec::new(),
            created_at: now.to_rfc3339(),
            updated_at: now.to_rfc3339(),
            pinned: false,
            archived: false,
        }
    }
}
