import axios from 'axios';

export const TOKEN_KEY = 'ceria_token';

/**
 * Instance Axios terpusat yang mengarah ke satu server Node.js + SQLite.
 * URL diambil dari VITE_API_URL (default: http://localhost:3000/api).
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 8000,
});

// Otomatis menyisipkan token JWT di header Authorization setiap kali request dikirim
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Bersihkan sesi secara otomatis jika token kedaluwarsa atau ditolak server (401)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = String(error?.config?.url || '');
    const isAuthAttempt =
      url.includes('/auth/login') || url.includes('/auth/register');

    if (error?.response?.status === 401 && !isAuthAttempt) {
      localStorage.removeItem(TOKEN_KEY);
      window.dispatchEvent(new Event('ceria:unauthorized'));
    }
    return Promise.reject(error);
  }
);

export default api;
