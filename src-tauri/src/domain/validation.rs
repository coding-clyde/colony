/// Validaciones ligeras usadas por los comandos.
/// La validación profunda de rutas/watch posts se hará en fases posteriores;
/// por ahora solo necesitamos comprobar globs y settle_ms.
pub fn validate_glob_string(pattern: &str) -> Result<(), String> {
    if pattern.trim().is_empty() {
        return Err("Glob pattern cannot be empty".to_string());
    }
    if pattern.contains("**/**") {
        return Err(format!(
            "Invalid glob pattern '{}': repeated recursive wildcard",
            pattern
        ));
    }
    Ok(())
}

pub fn validate_settle_ms(value: u32) -> Result<(), String> {
    if value == 0 {
        return Err("settle_ms must be greater than 0".to_string());
    }
    Ok(())
}
