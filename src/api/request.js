import axios from "axios";

const API_BASE = "/api/v1";
const WS_BASE = "ws://localhost:8000";

const instance = axios.create({
  baseURL: "/api/v1",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

instance.interceptors.response.use(
  (response) => {
    const responseData = response.data;

    if (typeof responseData !== "object" || responseData === null) {
      return responseData;
    }

    const { code, message, data } = responseData;

    if (code === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
      return Promise.reject(new Error(message || "请重新登录"));
    }

    if (code !== 0) {
      return Promise.reject(new Error(message || "请求失败"));
    }

    return data;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export { API_BASE, WS_BASE, instance as request };
