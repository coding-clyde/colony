use serde::{Deserialize, Serialize};

use crate::domain::checkpoint::CheckpointData;
use crate::domain::task::WorkerTaskData;
use crate::domain::watch_post::WatchPost;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Route {
    pub id: String,
    pub name: String,
    pub desc: Option<String>,
    pub icon: Option<String>,
    pub node: Option<String>,
    pub globs: Vec<String>,
    pub settle_ms: Option<u32>,
    pub created_at: String,
    pub updated_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "type", rename_all = "camelCase")]
pub enum RouteNode {
    WatchPost(WatchPost),
    Checkpoint(CheckpointData),
    WorkerTask(WorkerTaskData),
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct RouteCreateRequest {
    pub name: String,
    #[serde(default)]
    pub desc: Option<String>,
    #[serde(default)]
    pub icon: Option<String>,
    #[serde(default)]
    pub node: Option<String>,
    #[serde(default)]
    pub globs: Option<Vec<String>>,
    #[serde(default)]
    pub settle_ms: Option<u32>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct RouteUpdateRequest {
    #[serde(default)]
    pub name: Option<String>,
    #[serde(default)]
    pub desc: Option<String>,
    #[serde(default)]
    pub icon: Option<Option<String>>,
    #[serde(default)]
    pub node: Option<Option<String>>,
    #[serde(default)]
    pub globs: Option<Vec<String>>,
    #[serde(default)]
    pub settle_ms: Option<Option<u32>>,
}
