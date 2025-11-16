'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Beoordelaar } from '@/lib/types';

interface ActiveUserContextType {
  activeBeoordelaar: Beoordelaar | null;
  setActiveBeoordelaar: (beoordelaar: Beoordelaar) => void;
  clearActiveBeoordelaar: () => void;
}

const ActiveUserContext = createContext<ActiveUserContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'activeBeoordelaar';

export const ActiveUserProvider = ({ children }: { children: ReactNode }) => {
  const [activeBeoordelaar, setActiveBeoordelaarState] = useState<Beoordelaar | null>(() => {
    // Check if we are on the client side
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem(LOCAL_STORAGE_KEY);
      return savedUser ? JSON.parse(savedUser) : null;
    }
    return null;
  });

  useEffect(() => {
    if (activeBeoordelaar) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(activeBeoordelaar));
    } else {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  }, [activeBeoordelaar]);

  const setActiveBeoordelaar = (beoordelaar: Beoordelaar) => {
    setActiveBeoordelaarState(beoordelaar);
  };

  const clearActiveBeoordelaar = () => {
    setActiveBeoordelaarState(null);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  return (
    <ActiveUserContext.Provider value={{ activeBeoordelaar, setActiveBeoordelaar, clearActiveBeoordelaar }}>
      {children}
    </ActiveUserContext.Provider>
  );
};

export const useActiveUser = () => {
  const context = useContext(ActiveUserContext);
  if (context === undefined) {
    throw new Error('useActiveUser must be used within an ActiveUserProvider');
  }
  return context;
};
