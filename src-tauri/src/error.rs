#[derive(Debug, serde::Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ColonyError {
    pub code: String,
    pub message: String,
    pub details: Option<serde_json::Value>,
}

pub type ColonyResult<T> = Result<T, ColonyError>;
