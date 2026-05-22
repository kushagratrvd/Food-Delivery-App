import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type AuthContextValue = {
  isAuthenticated: boolean;
  hasOnboarded: boolean;
  isLoading: boolean;
  userName: string;
  signIn: (name?: string) => Promise<void>;
  signOut: () => Promise<void>;
  finishOnboarding: () => Promise<void>;
};

const AUTH_KEY = "fooddeliveryapp:auth";
const ONBOARDING_KEY = "fooddeliveryapp:onboarded";
const USER_NAME_KEY = "fooddeliveryapp:username";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [userName, setUserName] = useState("Guest");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      const [storedAuth, storedOnboarding, storedName] = await Promise.all([
        AsyncStorage.getItem(AUTH_KEY),
        AsyncStorage.getItem(ONBOARDING_KEY),
        AsyncStorage.getItem(USER_NAME_KEY),
      ]);

      setIsAuthenticated(storedAuth === "true");
      setHasOnboarded(storedOnboarding === "true");
      if (storedName) {
        setUserName(storedName);
      }
      setIsLoading(false);
    }

    restoreSession();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated,
      hasOnboarded,
      isLoading,
      userName,
      async signIn(name) {
        const resolvedName = name?.trim() || "Foodie";
        await Promise.all([
          AsyncStorage.setItem(AUTH_KEY, "true"),
          AsyncStorage.setItem(USER_NAME_KEY, resolvedName),
        ]);
        setUserName(resolvedName);
        setIsAuthenticated(true);
      },
      async signOut() {
        await AsyncStorage.removeItem(AUTH_KEY);
        setIsAuthenticated(false);
      },
      async finishOnboarding() {
        await AsyncStorage.setItem(ONBOARDING_KEY, "true");
        setHasOnboarded(true);
      },
    }),
    [hasOnboarded, isAuthenticated, isLoading, userName],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
