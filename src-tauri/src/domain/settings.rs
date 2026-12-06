use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Default, Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub enum Theme {
    #[default]
    System,
    Dark,
    Light,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Settings {
    pub theme: Theme,
    pub animations: bool,
    pub keep_running_in_tray: bool,
    pub start_minimized: bool,
    pub default_settle_ms: u64,
    pub journal_page_size: u32,
}

impl Default for Settings {
    fn default() -> Self {
        Self {
            theme: Theme::System,
            animations: true,
            keep_running_in_tray: true,
            start_minimized: false,
            default_settle_ms: 2000,
            journal_page_size: 100,
        }
    }
}

impl Settings {
    pub fn load_or_default() -> Self {
        Self::default()
    }
}
