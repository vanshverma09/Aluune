import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

interface AdminAuthContextType {
  isAdminLoggedIn: boolean;
  adminEmail: string | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Check if user is admin from Firestore
  const checkAdminStatus = async (uid: string): Promise<boolean> => {
    try {
      const adminDoc = await getDoc(doc(db, 'admins', uid));
      return adminDoc.exists() && adminDoc.data()?.isAdmin === true;
    } catch (error) {
      console.error('Error checking admin status:', error);
      return false;
    }
  };

  // Check for existing Firebase auth session
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const isAdmin = await checkAdminStatus(user.uid);
        if (isAdmin) {
          setIsAdminLoggedIn(true);
          setAdminEmail(user.email);
        } else {
          setIsAdminLoggedIn(false);
          setAdminEmail(null);
        }
      } else {
        setIsAdminLoggedIn(false);
        setAdminEmail(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // Check if user is admin in Firestore
      const isAdmin = await checkAdminStatus(userCredential.user.uid);
      
      if (isAdmin) {
        setIsAdminLoggedIn(true);
        setAdminEmail(userCredential.user.email);
        return { success: true };
      } else {
        // Not an admin, sign them out
        await signOut(auth);
        return { success: false, error: 'Access denied. Admin privileges required.' };
      }
    } catch (error: any) {
      console.error('Admin login error:', error);
      return { success: false, error: error.message || 'Invalid email or password' };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await signOut(auth);
      setIsAdminLoggedIn(false);
      setAdminEmail(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, []);

  if (loading) {
    return null; // Or a loading spinner
  }

  return (
    <AdminAuthContext.Provider value={{ isAdminLoggedIn, adminEmail, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}
