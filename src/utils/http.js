import axios from "axios";
import { CookieStorage, CookiesKeys } from "./cookie";

const http = axios.create({
  baseURL: import.meta.env.VITE_SERVER,
  timeout: 30000,
  headers: {
    Accept: "application/json",
  },
});

http.interceptors.request.use(
  (config) => {
    const token = CookieStorage.get(CookiesKeys.AuthToken) || null;
    const adminToken = CookieStorage.get(CookiesKeys.AdminToken) || null;
    
    // Halaman admin memakai token admin walaupun token pelanggan juga ada
    const isAdminPage = window.location.pathname.startsWith("/admin");
    const activeToken = isAdminPage
      ? adminToken || token
      : token || adminToken;

    if (activeToken) {
      config.headers.Authorization = `Bearer ${activeToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Token kedaluwarsa atau tidak valid: hapus supaya pengguna login ulang
http.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message;
    if (message === "Token expired" || message === "Invalid token") {
      const isAdminPage = window.location.pathname.startsWith("/admin");
      CookieStorage.remove(
        isAdminPage ? CookiesKeys.AdminToken : CookiesKeys.AuthToken,
      );
      window.location.assign(isAdminPage ? "/admin/login" : "/login");
    }
    return Promise.reject(error);
  },
);

export default http;
