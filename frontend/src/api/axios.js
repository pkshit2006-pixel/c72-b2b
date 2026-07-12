import axios from "axios";

// Create Centralized Axios Client
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
    headers: {
        "Content-Type": "application/json",
    },
});

// Request Interceptor: Attach JWT Token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor: Global Error Handling
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // If 401 Unauthorized, emit a custom event to notify AuthContext to clear session
        if (error.response && error.response.status === 401) {
            // Dispatch a custom event so the AuthContext can listen and clear state gracefully
            window.dispatchEvent(new Event("auth:unauthorized"));
        }
        return Promise.reject(error);
    }
);

export default api;
