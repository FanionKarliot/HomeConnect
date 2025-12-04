import axios from "axios";
import Cookies from "js-cookie";

const token = Cookies.get("authToken") || null; 
 

const api = axios.create({
  baseURL: "http://localhost:8000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    // Authorization: `Bearer ${token}`,
  },
});

api.interceptors.request.use(
  (config) => {
    const token = Cookies.get("authToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization;
    }

    return config;
  },
  
  (error) => {
    // Gérez les erreurs de configuration
    return Promise.reject(error);
  }
);