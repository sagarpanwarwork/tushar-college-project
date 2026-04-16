import axios from 'axios';

let backendUrl = import.meta.env.VITE_BACKEND_URL || '';

// Normalize URL: remove trailing slash and ensure /api is present if using a full domain
if (backendUrl) {
  backendUrl = backendUrl.replace(/\/$/, ""); // Remove trailing slash
  if (!backendUrl.endsWith("/api")) {
    backendUrl += "/api"; // Append /api if missing
  }
} else {
  backendUrl = '/api'; // Fallback for local proxy
}

const api = axios.create({
  baseURL: backendUrl,
});

api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('chat-user'));
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export default api;
