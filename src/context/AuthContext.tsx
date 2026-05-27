import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
    User,
} from "firebase/auth";
import React, { createContext, ReactNode, useEffect, useState } from "react";
import { AuthUser } from "../types/auth";
import { auth } from "../utils/firebaseConfig";

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

interface AuthProviderProps {
  children: ReactNode;
}

const USER_STORAGE_KEY = "@RickMortyApp:user";

export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => {},
  register: async () => {},
  logout: async () => {},
});

const mapFirebaseUser = (firebaseUser: User): AuthUser => {
  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email,
    displayName: firebaseUser.displayName,
  };
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadStoredUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem(USER_STORAGE_KEY);

        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.log("Error al cargar usuario guardado:", error);
      }
    };

    loadStoredUser();

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          const mappedUser = mapFirebaseUser(firebaseUser);

          setUser(mappedUser);
          await AsyncStorage.setItem(
            USER_STORAGE_KEY,
            JSON.stringify(mappedUser),
          );
        } else {
          setUser(null);
          await AsyncStorage.removeItem(USER_STORAGE_KEY);
        }
      } catch (error) {
        console.log("Error en el estado de autenticación:", error);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    const response = await signInWithEmailAndPassword(auth, email, password);
    const mappedUser = mapFirebaseUser(response.user);

    setUser(mappedUser);
    await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(mappedUser));
  };

  const register = async (email: string, password: string): Promise<void> => {
    const response = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    const mappedUser = mapFirebaseUser(response.user);

    setUser(mappedUser);
    await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(mappedUser));
  };

  const logout = async (): Promise<void> => {
    await signOut(auth);
    setUser(null);
    await AsyncStorage.removeItem(USER_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
