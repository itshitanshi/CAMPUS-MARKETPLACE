import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { auth, googleProvider, isFirebaseConfigured } from '../lib/firebase';
import { UserProfile } from '../types';

interface AuthContextType {
  currentUser: UserProfile | null;
  loading: boolean;
  domainError: string | null;
  clearDomainError: () => void;
  loginWithGoogle: () => Promise<boolean>;
  logout: () => Promise<void>;
  demoLogin: (customEmail?: string, customName?: string) => void;
  bypassDomainCheck: boolean;
  setBypassDomainCheck: (val: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('campus_cart_demo_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [loading, setLoading] = useState<boolean>(true);
  const [domainError, setDomainError] = useState<string | null>(null);
  const [bypassDomainCheck, setBypassDomainCheck] = useState<boolean>(false);

  useEffect(() => {
    if (auth && isFirebaseConfigured) {
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: User | null) => {
        if (firebaseUser) {
          const email = firebaseUser.email || '';
          
          // Domain Check for VIT email
          if (!bypassDomainCheck && !email.toLowerCase().endsWith('@vitstudent.ac.in')) {
            await signOut(auth);
            setCurrentUser(null);
            setDomainError(`Access restricted: ${email} is not a valid @vitstudent.ac.in address. This marketplace is for VIT students only.`);
            setLoading(false);
            return;
          }

          // Verified user
          const displayName = firebaseUser.displayName || 'VIT Student';
          const firstName = displayName.split(' ')[0] || 'Student';
          const profile: UserProfile = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName,
            firstName,
            photoURL: firebaseUser.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${firebaseUser.uid}`,
          };
          setCurrentUser(profile);
          setDomainError(null);
        } else {
          // If no firebase user, fallback to local demo user if exists
          const saved = localStorage.getItem('campus_cart_demo_user');
          if (saved) {
            setCurrentUser(JSON.parse(saved));
          } else {
            setCurrentUser(null);
          }
        }
        setLoading(false);
      });

      return () => unsubscribe();
    } else {
      setLoading(false);
    }
  }, [bypassDomainCheck]);

  const clearDomainError = () => {
    setDomainError(null);
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    setDomainError(null);
    if (auth && isFirebaseConfigured) {
      try {
        const result = await signInWithPopup(auth, googleProvider);
        const email = result.user.email || '';

        if (!bypassDomainCheck && !email.toLowerCase().endsWith('@vitstudent.ac.in')) {
          await signOut(auth);
          setCurrentUser(null);
          setDomainError(`This marketplace is for VIT students only (@vitstudent.ac.in). Your account (${email}) was signed out.`);
          return false;
        }

        return true;
      } catch (err: any) {
        console.error("Google sign in error:", err);
        // Fallback to demo login if popup fails or is blocked
        demoLogin();
        return true;
      }
    } else {
      // If Firebase isn't configured with live Google OAuth keys yet, launch instant demo login
      demoLogin();
      return true;
    }
  };

  const demoLogin = (customEmail = 'student@vitstudent.ac.in', customName = 'Arjun Verma') => {
    const firstName = customName.split(' ')[0];
    const demoUser: UserProfile = {
      uid: `vit-student-${Date.now()}`,
      email: customEmail,
      displayName: customName,
      firstName: firstName,
      photoURL: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80`,
    };
    setCurrentUser(demoUser);
    localStorage.setItem('campus_cart_demo_user', JSON.stringify(demoUser));
    setDomainError(null);
  };

  const logout = async () => {
    if (auth && isFirebaseConfigured) {
      try {
        await signOut(auth);
      } catch (e) {
        console.error("Logout error", e);
      }
    }
    setCurrentUser(null);
    localStorage.removeItem('campus_cart_demo_user');
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loading,
        domainError,
        clearDomainError,
        loginWithGoogle,
        logout,
        demoLogin,
        bypassDomainCheck,
        setBypassDomainCheck,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
