import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const attachAuthInterceptor = (getToken) => {
  const interceptorId = api.interceptors.request.use(
    async (config) => {
      const token = await getToken();

      console.log(
        "API Request:",
        config.method?.toUpperCase(),
        config.url,
        "Token attached:",
        !!token
      );

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    }
  );

  return () => api.interceptors.request.eject(interceptorId);
};

export default api;