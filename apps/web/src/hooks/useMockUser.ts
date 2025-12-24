'use client';

import { useState, useEffect } from 'react';

export interface MockUser {
  id: string;
  displayName: string;
  avatar: string;
}

const AVATARS = ['🧑‍🎓', '👨‍🎓', '👩‍🎓', '🦸', '🦸‍♀️', '🧙', '🧙‍♀️', '🥷', '👨‍🚀', '👩‍🚀', '🧑‍💻', '👨‍🔬', '👩‍🔬'];

const STORAGE_KEY = 'smartclass-mock-user';

export function useMockUser() {
  const [user, setUser] = useState<MockUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load user from localStorage on mount
    const storedUser = localStorage.getItem(STORAGE_KEY);
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to parse stored user:', error);
      }
    }
    setLoading(false);
  }, []);

  const login = (displayName: string) => {
    const newUser: MockUser = {
      id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      displayName: displayName.trim(),
      avatar: AVATARS[Math.floor(Math.random() * AVATARS.length)],
    };
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  const updateDisplayName = (newName: string) => {
    if (!user) return;
    
    const updatedUser = { ...user, displayName: newName.trim() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  return {
    user,
    loading,
    login,
    logout,
    updateDisplayName,
    isAuthenticated: !!user,
  };
}
