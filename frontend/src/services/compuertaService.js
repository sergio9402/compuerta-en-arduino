import { API_BASE_URL } from "../config/api";

async function request(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || "Error de comunicación con el servidor");
  }

  return response.json().catch(() => ({}));
}

export const compuertaService = {
  abrir: () => request("/abrir"),
  cerrar: () => request("/cerrar"),
  abrirTemporal: (segundos) => request(`/abrir-temporal?segundos=${segundos}`),
};