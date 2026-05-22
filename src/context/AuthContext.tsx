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
  userPhone: string;
  signIn: (name?: string, phone?: string) => Promise<void>;
  signOut: () => Promise<void>;
  finishOnboarding: () => Promise<void>;
};

const AUTH_KEY = "fooddeliveryapp:auth";
const ONBOARDING_KEY = "fooddeliveryapp:onboarded";
const USER_NAME_KEY = "fooddeliveryapp:username";
const USER_PHONE_KEY = "fooddeliveryapp:userphone";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [userName, setUserName] = useState("Guest");
  const [userPhone, setUserPhone] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      const [storedAuth, storedOnboarding, storedName, storedPhone] = await Promise.all([
        AsyncStorage.getItem(AUTH_KEY),
        AsyncStorage.getItem(ONBOARDING_KEY),
        AsyncStorage.getItem(USER_NAME_KEY),
        AsyncStorage.getItem(USER_PHONE_KEY),
      ]);

      setIsAuthenticated(storedAuth === "true");
      setHasOnboarded(storedOnboarding === "true");
      if (storedName) {
        setUserName(storedName);
      }
      if (storedPhone) {
        setUserPhone(storedPhone);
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
      userPhone,
      async signIn(name, phone) {
          const resolvedName = name?.trim() || "Foodie";
          const resolvedPhone = phone?.trim() || "";
          await Promise.all([
            AsyncStorage.setItem(AUTH_KEY, "true"),
            AsyncStorage.setItem(USER_NAME_KEY, resolvedName),
            AsyncStorage.setItem(USER_PHONE_KEY, resolvedPhone),
          ]);
          setUserName(resolvedName);
          setUserPhone(resolvedPhone);
          setIsAuthenticated(true);
        },
      async signOut() {
        await Promise.all([
          AsyncStorage.removeItem(AUTH_KEY),
          AsyncStorage.removeItem(USER_NAME_KEY),
          AsyncStorage.removeItem(USER_PHONE_KEY),
        ]);
        setIsAuthenticated(false);
        setUserName("Guest");
        setUserPhone("");
      },
      async finishOnboarding() {
        await AsyncStorage.setItem(ONBOARDING_KEY, "true");
        setHasOnboarded(true);
      },
    }),
    [hasOnboarded, isAuthenticated, isLoading, userName, userPhone],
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
