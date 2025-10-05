"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  UserCredential,
  User as FirebaseUser
} from 'firebase/auth'
import { auth } from './firebase'
import { enhancedGoogleSignIn, enhancedMicrosoftSignIn } from './auth-helpers'

export interface User {
  id: string
  name: string
  email: string
  phone: string
  location: string
  role: string
  company: string
  bio: string
  joinDate: string
  avatar: string
}

interface UserContextType {
  user: User | null
  updateUser: (data: Partial<User>) => void
  login: (email: string, password: string) => Promise<boolean>
  signup: (name: string, email: string, password: string) => Promise<boolean>
  signInWithGoogle: () => Promise<boolean>
  signInWithMicrosoft: () => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
}

const UserContext = createContext<UserContextType | undefined>(undefined)

const defaultUser: User = {
  id: "user-1",
  name: "Sophia Miller",
  email: "sophia.miller@company.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  role: "Growth PM",
  company: "TechCorp Inc.",
  bio: "Passionate about competitive intelligence and market analysis. 5+ years of experience in product management and growth strategy.",
  joinDate: "January 2023",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sophia",
}

// Helper function to convert Firebase user to app user
const createUserFromFirebase = (firebaseUser: FirebaseUser, displayName?: string): User => {
  return {
    id: firebaseUser.uid,
    name: displayName || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
    email: firebaseUser.email || '',
    phone: firebaseUser.phoneNumber || '',
    location: '',
    role: 'Product Manager',
    company: '',
    bio: '',
    joinDate: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${firebaseUser.email || firebaseUser.uid}`,
  };
};

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Listen for auth state changes
    const unsubscribe = auth.onAuthStateChanged((firebaseUser) => {
      if (firebaseUser) {
        const stored = localStorage.getItem("current-user")
        if (stored) {
          try {
            setUser(JSON.parse(stored))
          } catch (e) {
            console.error("Failed to parse stored user:", e)
            setUser(createUserFromFirebase(firebaseUser))
          }
        } else {
          setUser(createUserFromFirebase(firebaseUser))
        }
      } else {
        setUser(null)
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem("current-user", JSON.stringify(user))
    } else {
      localStorage.removeItem("current-user")
    }
  }, [user])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const newUser = createUserFromFirebase(userCredential.user);
      setUser(newUser);
      return true;
    } catch (error) {
      console.error("Login error:", error);
      return false;
    }
  }

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const newUser = createUserFromFirebase(userCredential.user, name);
      setUser(newUser);
      return true;
    } catch (error) {
      console.error("Signup error:", error);
      return false;
    }
  }

  const signInWithGoogle = async (): Promise<boolean> => {
    try {
      const result = await enhancedGoogleSignIn();
      if (result?.user) {
        const newUser = createUserFromFirebase(result.user);
        setUser(newUser);
        localStorage.setItem('user', JSON.stringify(newUser));
        return true;
      }
      return false;
    } catch (error) {
      console.error("Google sign-in error:", error);
      return false;
    }
  }

  const signInWithMicrosoft = async (): Promise<boolean> => {
    try {
      const result = await enhancedMicrosoftSignIn();
      if (result?.user) {
        const newUser = createUserFromFirebase(result.user);
        setUser(newUser);
        localStorage.setItem('user', JSON.stringify(newUser));
        return true;
      }
      return false;
    } catch (error) {
      console.error("Microsoft sign-in error:", error);
      return false;
    }
  }

  const createUser = async (name: string, email: string): Promise<boolean> => {
    const newUser = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      email,
      phone: "",
      location: "",
      role: "Product Manager",
      company: "",
      bio: "",
      joinDate: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    }

    setUser(newUser)
    return true
  }

  const updateUser = (data: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...data } : null))
  }

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      localStorage.removeItem("current-user");
      localStorage.removeItem("selected-competitors");
      window.location.href = "/signup";
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  return (
    <UserContext.Provider
      value={{
        user,
        updateUser,
        login,
        signup,
        signInWithGoogle,
        signInWithMicrosoft,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error("useUser must be used within UserProvider")
  }
  return context
}
