import { createContext, useState, useMemo, useEffect } from "react";
import jwt_decode from "jwt-decode";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);

  // On mount, check if token exists in localStorage
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwt_decode(token);
        const role = decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
        const email = decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"];
        const name = decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"];
        setAuth({
          user: { email, name },
          roles: [role],
          accessToken: token
        });
      } catch (err) {
        console.error("Invalid token", err);
        localStorage.removeItem("token");
        setAuth(null);
      }
    }
  }, []);

  const login = (authData) => {
    setAuth(authData);
    localStorage.setItem("token", authData.accessToken);
  };

  const logout = () => {
    setAuth(null);
    localStorage.removeItem("token");
  };

  const value = useMemo(() => ({ auth, setAuth, login, logout }), [auth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;