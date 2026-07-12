import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
});

// Attach the JWT (if present) to every outgoing request.
// Reads from localStorage directly (instead of importing the Redux store)
// to avoid a circular import: store -> authSlice -> authThunks -> axiosInstance -> store.
axiosInstance.interceptors.request.use((config) => {
  const stored = localStorage.getItem("auth");
  if (stored) {
    try {
      const { token } = JSON.parse(stored);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      // Ignore malformed localStorage data
    }
  }
  return config;
});

// Handle expired/invalid tokens globally
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token invalid or expired — clear local session
      localStorage.removeItem("auth");
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;