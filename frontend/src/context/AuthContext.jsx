import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { adminService } from '../services/adminService';
import { TOKEN_STORAGE_KEY } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkSession = useCallback(async () => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!token) {
      setAdmin(null);
      setLoading(false);
      return;
    }

    try {
      const data = await adminService.getMe();
      setAdmin(data.admin);
    } catch {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const login = async (credentials) => {
    const data = await adminService.login(credentials);
    if (data?.token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
    }
    setAdmin(data.admin);
    return data.admin;
  };

  const setupAdmin = async (payload) => {
    const data = await adminService.setupAdmin(payload);
    if (data?.token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
    }
    setAdmin(data.admin);
    return data.admin;
  };

  const logout = async () => {
    try {
      await adminService.logout();
    } catch {
      // Ignore network errors on logout and clear local session
    } finally {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      setAdmin(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        isAuthenticated: Boolean(admin),
        loading,
        login,
        setupAdmin,
        logout,
        refreshSession: checkSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
