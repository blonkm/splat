
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Beoordelaar } from '@/lib/types';
import { mockBeoordelaars } from '@/lib/data';

interface AuthContextType {
  user: Beoordelaar | null;
  setUser: (user: Beoordelaar | null) => void;
  login: (email: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<Beoordelaar | null>(mockBeoordelaars.find(b => b.rol === 'examenfunctionaris') || null);

  const login = (email: string): boolean => {
    const foundUser = mockBeoordelaars.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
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
