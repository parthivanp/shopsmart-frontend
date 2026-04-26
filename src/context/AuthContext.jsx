import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("shopsmart-users")) || [];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem("shopsmart-current-user")) || null;
  });

  useEffect(() => {
    localStorage.setItem("shopsmart-users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("shopsmart-current-user", JSON.stringify(currentUser));
  }, [currentUser]);

  const signup = ({ name, email, password }) => {
    const existing = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase(),
    );

    if (existing) {
      return { success: false, message: "Email already registered" };
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role: email.toLowerCase() === "admin@shopsmart.com" ? "admin" : "user",
    };

    setUsers((prev) => [...prev, newUser]);
    return {
      success: true,
      message: "Account created successfully. Please sign in.",
    };
  };

  const login = ({ email, password }) => {
    const foundUser = users.find(
      (user) =>
        user.email.toLowerCase() === email.toLowerCase() &&
        user.password === password,
    );

    if (!foundUser) {
      return { success: false, message: "Invalid email or password" };
    }

    setCurrentUser(foundUser);
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
