import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchAPI } from '../api';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('hireloop_token');
      if (token) {
        // Need to add an endpoint like /auth/me to the backend if not exists, 
        // or just parse from JWT if it contains user info.
        // For simplicity, we just check if token exists. A real app would validate it.
        try {
           // We assume there's an auth/me endpoint or we can decode token
           const data = await fetchAPI('/auth/me');
           if (data?.data) {
             setUser(data.data);
           }
        } catch (error) {
           console.error("Auth failed on init", error);
           localStorage.removeItem('hireloop_token');
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = (token: string, userData: User) => {
    localStorage.setItem('hireloop_token', token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('hireloop_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
