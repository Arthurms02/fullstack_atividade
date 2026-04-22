import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/api/token/refresh/")
    ) {
      originalRequest._retry = true;

      try {
        await api.post("/api/token/refresh/"); // O refresh token será lido do cookie HttpOnly
        return api(originalRequest);
      } catch (refreshError) {
        if (window.location.pathname !== "/login") {
          window.location.href = "/login";
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export const favoritarFoto = async (fotoId: number) => {
  try {
    const response = await api.post("/api/v1/favoritos/", { foto: fotoId });
    return response.data;
  } catch (error: any) {
    console.error("Detalhes do erro 400:", error.response?.data);
    throw error;
  }
};

export const desfavoritarFoto = async (favoritoId: number) => {
  try {
    const response = await api.delete(`/api/v1/favoritos/${favoritoId}/`);
    return response.data;
  } catch (error: any) {
    console.error("Erro ao desfavoritar a foto:", error.response?.data || error.message);
    throw error;
  }
};

export default api;
