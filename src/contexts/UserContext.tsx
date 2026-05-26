'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import API_ENDPOINTS from '@/lib/api/end-point';
import { useRouter } from 'next/navigation';

interface User {
  name: string;
  email: string;
  role?: string;
}

interface UserContextType {
  user: User | null;
  loading: boolean;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchUser = async () => {
    try {
      let response = await fetch(API_ENDPOINTS.auth.ME, {
        credentials: 'include',
      });
      
      // If token expired (401), try to refresh
      if (response.status === 401) {
        const refreshResponse = await fetch(API_ENDPOINTS.auth.REFRESH, {
          method: 'POST',
          credentials: 'include',
        });
        
        if (refreshResponse.ok) {
          // Retry fetching user with new token
          response = await fetch(API_ENDPOINTS.auth.ME, {
            credentials: 'include',
          });
        }
      }
      
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error('UserContext - fetch error:', error);
      setUser(null);
    }
    setLoading(false);
  };

  const logout = async () => {
    try {
      const response = await fetch(API_ENDPOINTS.auth.LOGOUT, {
        method: 'POST',
        credentials: 'include',
      });
      
      if (response.ok) {
        setUser(null);
        router.push('/auth/login');
      }
    } catch {
      // Silent fail - user is logged out anyway
    }
  };

  const refreshUser = async () => {
    setLoading(true);
    await fetchUser();
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // Redirect to login if no user and not loading
  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
    }
  }, [loading, user, router]);

  return (
    <UserContext.Provider value={{ user, loading, logout, refreshUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}

export default UserContext;
