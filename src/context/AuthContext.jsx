import { createContext, useContext, useState } from "react";

export const AuthContext = createContext(null);

const TOKEN_KEY = "shelf.token";
const USER_KEY = "shelf.user";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() =>
    localStorage.getItem(TOKEN_KEY)
  );
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem(USER_KEY))
  );
  const [reason, setReason] = useState("");

  function login(newToken, newUser) {
    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
    setReason("");
  }

  function logout(why = "") {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
    setReason(why);
  }

  return (
    <AuthContext value={{ token, user, reason, login, logout }}>
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  const auth = useContext(AuthContext);

  if (auth === null) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  return auth;
}