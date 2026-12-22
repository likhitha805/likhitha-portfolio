import axios from 'axios';

const rawBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, '');
export const SERVER_BASE_URL = API_BASE_URL.replace(/\/api$/, '');

export const TOKEN_STORAGE_KEY = 'likhitha_portfolio_admin_token';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 20000,
  headers: {
    Accept: 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      (error.code === 'ERR_NETWORK'
        ? 'Unable to connect to the backend API server. Make sure the Express server is running.'
        : error.message || 'An unexpected error occurred.');

    const enhanced = new Error(message);
    enhanced.status = error.response?.status;
    enhanced.errors = error.response?.data?.errors || null;
    enhanced.isNetworkError = error.code === 'ERR_NETWORK';
    return Promise.reject(enhanced);
  }
);

export default api;
