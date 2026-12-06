use serde::{Deserialize, Serialize};
use std::sync::Arc;

pub const SCHEMA_VERSION: u32 = 1;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Workspace {
    pub schema_version: u32,
    pub watch_posts: Vec<crate::domain::WatchPost>,
    pub routes: Vec<crate::domain::Route>,
    pub settings: crate::domain::Settings,
}

impl Default for Workspace {
    fn default() -> Self {
        Self {
            schema_version: SCHEMA_VERSION,
            watch_posts: vec![],
            routes: vec![],
            settings: crate::domain::Settings::default(),
        }
    }
}

impl Workspace {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn as_arc(&self) -> Arc<Self> {
        Arc::new(self.clone())
    }
}
