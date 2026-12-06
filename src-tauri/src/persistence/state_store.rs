#![allow(dead_code)]
/// Scaffold para state.json (fase 3/4)
pub const STATE_FILE: &str = "state.json";

/// Estructura de estado simplificada para fase 2
#[derive(Debug, Default, serde::Serialize, serde::Deserialize)]
pub struct StateStore {
    pub processed_count: u64,
    pub last_processed_path: Option<String>,
    pub journal_entries: Vec<JournalEntry>,
}

/// Entrada de diario simple
#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
pub struct JournalEntry {
    pub path: String,
    pub operation: String, // "move", "journal", "trash"
    pub timestamp: String,
}
