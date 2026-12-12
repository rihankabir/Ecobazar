import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,

  timeout: Number(import.meta.env.VITE_API_TIMEOUT || 10000),

  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    if (import.meta.env.DEV) {
      console.log("API Request:", config.method?.toUpperCase(), config.url);
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      console.log("API Response:", response.status, response.config.url);
    }

    return response;
  },

  (error) => {
    if (error.response) {
      const status = error.response.status;

      switch (status) {
        case 401:
          console.error("Unauthorized");
          break;

        case 403:
          console.error("Access forbidden");
          break;

        case 404:
          console.error("Resource not found");
          break;

        case 422:
          console.error("Validation failed");
          break;

        case 429:
          console.error("Too many requests");
          break;

        case 500:
          console.error("Internal server error");
          break;

        default:
          console.error("API error:", status);
      }
    } else if (error.request) {
      console.error("No response received from server");
    } else {
      console.error("Request error:", error.message);
    }

    return Promise.reject(error);
  },
);

export default api;
