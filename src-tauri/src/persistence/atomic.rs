use serde::Serialize;
use std::path::Path;

/// Escritura atómica: escribe a un archivo temporal en el mismo directorio y
/// luego reemplaza el destino.
pub fn write_json_atomic<T: Serialize>(path: &Path, value: &T) -> std::io::Result<()> {
    let parent = path.parent().ok_or_else(|| {
        std::io::Error::new(std::io::ErrorKind::InvalidInput, "No parent directory")
    })?;

    std::fs::create_dir_all(parent)?;

    let mut tmp = tempfile::NamedTempFile::new_in(parent)?;
    serde_json::to_writer_pretty(&mut tmp, value)?;

    // `persist` reemplaza el destino de forma atómica en la misma partición.
    match tmp.persist(path) {
        Ok(_) => Ok(()),
        Err(err) => {
            // Fallback: escribir directamente si el rename atómico falla.
            std::fs::write(path, serde_json::to_vec_pretty(value)?)?;
            drop(err);
            Ok(())
        }
    }
}
