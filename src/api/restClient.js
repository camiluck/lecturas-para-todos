// Cliente REST: consume los endpoints /api/* del backend mock
import { apiUrl } from './http';

async function getJson(path) {
  const response = await fetch(apiUrl(path));
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || `Error ${response.status} al consultar ${path}`);
  }
  return response.json();
}

export const restClient = {
  getStats: () => getJson('/api/stats'),
  getUsers: () => getJson('/api/users'),
  getUser: (id) => getJson(`/api/users/${id}`),
};
