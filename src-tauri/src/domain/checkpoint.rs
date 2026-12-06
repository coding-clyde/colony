use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "kind", rename_all = "camelCase")]
pub enum Checkpoint {
    Extension {
        values: Vec<String>,
        negate: bool,
    },
    NameContains {
        value: String,
        case_sensitive: bool,
        negate: bool,
    },
    NameRegex {
        pattern: String,
        negate: bool,
    },
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CheckpointData {
    pub checkpoint: Checkpoint,
}

impl Default for CheckpointData {
    fn default() -> Self {
        Self {
            checkpoint: Checkpoint::Extension {
                values: vec!["*".to_string()],
                negate: false,
            },
        }
    }
}
