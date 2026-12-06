use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "kind", rename_all = "camelCase")]
pub enum WorkerTask {
    Move {
        destination: String,
        preserve_structure: bool,
    },
    JournalNote {
        text: String,
    },
    Trash,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct WorkerTaskData {
    pub task: WorkerTask,
}

impl Default for WorkerTaskData {
    fn default() -> Self {
        Self {
            task: WorkerTask::JournalNote {
                text: "Processed by Colony".to_string(),
            },
        }
    }
}
