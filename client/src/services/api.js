
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Add authentication token to API requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("medicare_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
