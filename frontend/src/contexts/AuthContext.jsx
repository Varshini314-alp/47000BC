
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

const AuthContext = createContext(null);

async function getCurrentUser() {
  const response = await fetch("/api/me", {
    method: "GET",
    credentials: "include",
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.detail || data.error || "Unable to retrieve login session."
    );
  }

  return data.user || null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined);
  const [loading, setLoading] = useState(true);

  // Check whether an existing session is valid.
  useEffect(() => {
    let active = true;

    getCurrentUser()
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Login using SQLite username and password.
  const login = useCallback(async (username, password) => {
    const response = await fetch("/api/session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        username: username.trim(),
        password,
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data.detail || data.error || "Login failed. Please try again."
      );
    }

    const currentUser = await getCurrentUser();
    setUser(currentUser);

    return currentUser;
  }, []);

  // Registration is disabled.
  const register = useCallback(async () => {
    throw new Error(
      "Registration is currently disabled. Please contact your administrator."
    );
  }, []);

  // Logout and clear the server-side session.
  const logout = useCallback(async () => {
    const response = await fetch("/api/session", {
      method: "DELETE",
      credentials: "include",
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.detail || data.error || "Logout failed.");
    }

    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
