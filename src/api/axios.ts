import axios from 'axios';

const api = axios.create({
  // mantenha como você já usa: base inclui /api/v1/ e as chamadas fazem "tasks"
  baseURL: (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '/') // garante 1 barra no fim
});

api.interceptors.request.use((config) => {
  const t = localStorage.getItem('token');
  if (t) {
    config.headers['Authorization'] = `Bearer ${t}`;
  }

  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err?.response?.status === 401) {
      localStorage.removeItem('token');
      location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;

