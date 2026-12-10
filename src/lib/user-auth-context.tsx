'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export interface CustomerAddress {
  id: string;
  label: 'Home' | 'Office' | 'Other';
  fullName: string;
  phone: string;
  addressLine1: string; // House/Flat/Floor
  addressLine2?: string; // Street/Area/Locality
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone: string; // WhatsApp Number
  addresses: CustomerAddress[];
  role: 'CUSTOMER';
  avatarUrl?: string;
  createdAt?: string;
}

interface UserAuthContextType {
  user: CustomerUser | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  login: (emailOrPhone: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (signupData: {
    name: string;
    email: string;
    phone: string;
    password?: string;
    address?: Omit<CustomerAddress, 'id'>;
  }) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: (customData?: Partial<CustomerUser>) => Promise<boolean>;
  logout: () => void;
  saveAddress: (address: Omit<CustomerAddress, 'id'>) => void;
}

const UserAuthContext = createContext<UserAuthContextType | undefined>(undefined);

const STORAGE_KEY = 'biztech_customer_user';

export function UserAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<CustomerUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize from localStorage or mock session
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.role === 'CUSTOMER') {
          setUser(parsed);
        }
      }
    } catch (e) {
      console.warn('Failed to parse customer session', e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveUserSession = (newUser: CustomerUser) => {
    setUser(newUser);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
      // Save phone and name for quick checkout autofill
      sessionStorage.setItem('biztech_buyer_phone', newUser.phone);
      sessionStorage.setItem('biztech_buyer_name', newUser.name);
      // Set customer cookie
      document.cookie = `biztech_customer_session=active; path=/; max-age=${60 * 60 * 24 * 30}`;
    }
  };

  const login = async (emailOrPhone: string, password: string) => {
    try {
      const res = await fetch('/api/auth/customer/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrPhone, password }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.user) {
        saveUserSession(data.user);
        toast.success(`Welcome back, ${data.user.name}!`);
        return { success: true };
      }
      return { success: false, error: data.error || 'Invalid credentials' };
    } catch (e) {
      return { success: false, error: 'Network error during login' };
    }
  };

  const signup = async (signupData: {
    name: string;
    email: string;
    phone: string;
    password?: string;
    address?: Omit<CustomerAddress, 'id'>;
  }) => {
    try {
      const res = await fetch('/api/auth/customer/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signupData),
      });
      const data = await res.json();
      if (res.ok && data.success && data.user) {
        saveUserSession(data.user);
        toast.success(`Account created successfully! Welcome to Biztech.`);
        return { success: true };
      }
      return { success: false, error: data.error || 'Signup failed' };
    } catch (e) {
      return { success: false, error: 'Network error during registration' };
    }
  };

  const loginWithGoogle = async (customData?: Partial<CustomerUser>) => {
    try {
      const res = await fetch('/api/auth/customer/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customData || {}),
      });
      const data = await res.json();
      if (res.ok && data.success && data.user) {
        saveUserSession(data.user);
        toast.success(`Logged in with Google as ${data.user.name}`);
        return true;
      }
      return false;
    } catch {
      toast.error('Google Sign-In failed');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem('biztech_buyer_phone');
      sessionStorage.removeItem('biztech_buyer_name');
      document.cookie = 'biztech_customer_session=; path=/; max-age=0';
    }
    toast.success('Logged out successfully');
  };

  const saveAddress = (addr: Omit<CustomerAddress, 'id'>) => {
    if (!user) return;
    const newAddress: CustomerAddress = {
      ...addr,
      id: `addr_${Date.now()}`,
      isDefault: true,
    };
    const updatedUser: CustomerUser = {
      ...user,
      addresses: [newAddress, ...user.addresses.map((a) => ({ ...a, isDefault: false }))],
    };
    saveUserSession(updatedUser);
    toast.success('Delivery address saved!');
  };

  return (
    <UserAuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        isLoading,
        login,
        signup,
        loginWithGoogle,
        logout,
        saveAddress,
      }}
    >
      {children}
    </UserAuthContext.Provider>
  );
}

export function useUserAuth() {
  const context = useContext(UserAuthContext);
  if (!context) {
    throw new Error('useUserAuth must be used within a UserAuthProvider');
  }
  return context;
}
