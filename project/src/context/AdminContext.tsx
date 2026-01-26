import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AdminUser {
  id: string;
  name: string;
  email: string;
}

interface AdminContextType {
  admin: AdminUser | null;
  isAuthenticated: boolean;
  loginAdmin: (email: string, password: string) => boolean;
  logoutAdmin: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

// Pre-set admin credentials
const ADMIN_CREDENTIALS = {
  email: 'admin@tabletoss.com',
  password: 'admin123456'
};

export function AdminProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);

  const loginAdmin = (email: string, password: string): boolean => {
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      setAdmin({
        id: '1',
        name: 'Administrator',
        email: email
      });
      localStorage.setItem('admin_session', JSON.stringify({ id: '1', name: 'Administrator', email }));
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setAdmin(null);
    localStorage.removeItem('admin_session');
  };

  // Check if admin session exists on mount
  React.useEffect(() => {
    const savedSession = localStorage.getItem('admin_session');
    if (savedSession) {
      try {
        const adminData = JSON.parse(savedSession);
        setAdmin(adminData);
      } catch (e) {
        localStorage.removeItem('admin_session');
      }
    }
  }, []);

  return (
    <AdminContext.Provider
      value={{
        admin,
        isAuthenticated: !!admin,
        loginAdmin,
        logoutAdmin
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return context;
}
