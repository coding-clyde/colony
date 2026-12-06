use std::sync::atomic::{AtomicU64, Ordering};

#[derive(Default)]
pub struct RuntimeStateService {
    processed_count: AtomicU64,
}

impl RuntimeStateService {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn processed_count(&self) -> u64 {
        self.processed_count.load(Ordering::Relaxed)
    }

    pub fn increment_processed(&self) {
        self.processed_count.fetch_add(1, Ordering::Relaxed);
    }
}
