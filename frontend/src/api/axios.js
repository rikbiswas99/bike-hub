import axios from "axios";

export const TOKEN_KEY = "bikehub_token";

// One shared Axios instance. Every API call in the app will use this.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

// Before every request: if the user is logged in, attach the token (the "ticket")
api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // localStorage not available: continue without a token
  }
  return config;
});

// After every response: if the server says "401 not logged in" while we hold a token,
// the token has expired (or is fake). Delete it and go to the login page.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || "";
    const onLoginPage = ["/login", "/register"].includes(window.location.pathname);

    if (error.response?.status === 401 && !url.includes("/auth/login") && !onLoginPage) {
      try {
        if (localStorage.getItem(TOKEN_KEY)) {
          localStorage.removeItem(TOKEN_KEY);
          window.location.assign("/login");
        }
      } catch {
        // ignore
      }
    }
    return Promise.reject(error);
  }
);

export default api;