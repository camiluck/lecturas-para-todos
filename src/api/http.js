// Construye una URL absoluta a partir de una ruta relativa.
// (fetch en Node/Jest no acepta rutas relativas como "/api/users")
export function apiUrl(path) {
  return new URL(path, window.location.origin).toString();
}
