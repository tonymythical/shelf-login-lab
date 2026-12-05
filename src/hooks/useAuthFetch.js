import { BASE } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export function useAuthFetch() {
  const { token, logout } = useAuth();

  return async function authFetch(path, options = {}) {
    const response = await fetch(BASE + path, {
      ...options,
      headers: {
        ...options.headers,
        ...(token
          ? { Authorization: `Bearer ${token}` }
          : {}),
      },
    });

    if (response.status === 401 && token) {
      logout("expired");
    }

    return response;
  };
}