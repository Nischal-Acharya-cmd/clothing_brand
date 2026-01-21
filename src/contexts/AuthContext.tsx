import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  isAdmin?: boolean;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  signup: (email: string, password: string, name: string) => Promise<{ success: boolean; error?: string }>;
  updateProfile: (data: { name?: string; email?: string; password?: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const API_BASE = import.meta.env.VITE_API_BASE || '';

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    // try to fetch /api/auth/me
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const body = await res.json();
          setUser(body.user);
        } else {
          localStorage.removeItem('token');
        }
      } catch (err) {
        localStorage.removeItem('token');
      }
    })();
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      let body: any = null;
      try {
        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('application/json')) body = await res.json();
        else {
          const text = await res.text();
          body = text ? { message: text } : null;
        }
      } catch (err) {
        body = null;
      }
      if (!res.ok) {
        setIsLoading(false);
        return { success: false, error: (body && (body.error || body.message)) || 'Login failed' };
      }
      localStorage.setItem('token', body.token);
      localStorage.setItem('user', JSON.stringify(body.user));
      setUser(body.user);
      setIsLoading(false);
      return { success: true };
    } catch (err: any) {
      setIsLoading(false);
      return { success: false, error: err.message || 'Network error' };
    }
  };

  const updateProfile = async (data: { name?: string; email?: string; password?: string }) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/api/auth/me`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(data),
      });

      let body: any = null;
      try {
        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('application/json')) body = await res.json();
        else {
          const text = await res.text();
          body = text ? { message: text } : null;
        }
      } catch (e) {
        body = null;
      }

      if (!res.ok) {
        setIsLoading(false);
        return { success: false, error: (body && (body.error || body.message)) || 'Update failed' };
      }

      if (body && body.user) {
        setUser(body.user);
        localStorage.setItem('user', JSON.stringify(body.user));
      }

      setIsLoading(false);
      return { success: true };
    } catch (err: any) {
      setIsLoading(false);
      return { success: false, error: err.message || 'Network error' };
    }
  };

  const loginWithGoogle = async () => {
    // Placeholder for OAuth flow; keep mock behavior for now
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    const googleUser: User = {
      id: 'google-' + Date.now(),
      email: 'user@gmail.com',
      name: 'Google User',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      isAdmin: false,
    };
    setUser(googleUser);
    localStorage.setItem('user', JSON.stringify(googleUser));
    setIsLoading(false);
    return { success: true };
  };

  const signup = async (email: string, password: string, name: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name }),
      });
      let body: any = null;
      try {
        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('application/json')) body = await res.json();
        else {
          const text = await res.text();
          body = text ? { message: text } : null;
        }
      } catch (err) {
        body = null;
      }

      if (!res.ok) {
        setIsLoading(false);
        return { success: false, error: (body && (body.error || body.message)) || 'Signup failed' };
      }

      // Do NOT auto-login on signup. Let user sign in manually.
      setIsLoading(false);
      return { success: true };
    } catch (err: any) {
      setIsLoading(false);
      return { success: false, error: err.message || 'Network error' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        loginWithGoogle,
        signup,
        updateProfile,
        logout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
