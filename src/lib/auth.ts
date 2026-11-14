import { useState, useEffect } from "react";
import { isSupabaseConfigured, supabase } from "./supabase";
import { DataRepository } from "./data-repository";

const SESSION_KEY = "mf_admin_authenticated";
const SESSION_EXPIRY_KEY = "mf_admin_session_expiry";

export type AuthProvider = "supabase" | "local";

export interface AdminAuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  authProvider: AuthProvider;
  userEmail: string | null;
}

export const AuthManager = {
  getProvider(): AuthProvider {
    return isSupabaseConfigured() ? "supabase" : "local";
  },

  async checkAuth(): Promise<boolean> {
    if (typeof window === "undefined") return false;

    if (isSupabaseConfigured() && supabase) {
      try {
        const { data } = await supabase.auth.getSession();
        return Boolean(data.session);
      } catch (err) {
        console.warn("Supabase auth check error:", err);
      }
    }

    // Local Passcode Session Check
    const isAuth = sessionStorage.getItem(SESSION_KEY) === "true";
    const expiry = Number(sessionStorage.getItem(SESSION_EXPIRY_KEY) || 0);
    if (isAuth && expiry > Date.now()) {
      return true;
    }
    // Session expired
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_EXPIRY_KEY);
    return false;
  },

  async login(passwordOrEmail: string, passwordIfSupabase?: string): Promise<{ success: boolean; error?: string }> {
    if (isSupabaseConfigured() && supabase) {
      try {
        const email = passwordOrEmail;
        const password = passwordIfSupabase || "";
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) return { success: false, error: error.message };
        return { success: true };
      } catch (err: any) {
        return { success: false, error: err.message || "Failed to sign in with Supabase" };
      }
    }

    // Local Passcode Verification
    const passcode = passwordOrEmail.trim();
    const settings = await DataRepository.getSettings();
    const validPasscode = settings.adminPasscodeHash || "admin123";

    if (passcode === validPasscode) {
      // 8-hour session
      sessionStorage.setItem(SESSION_KEY, "true");
      sessionStorage.setItem(SESSION_EXPIRY_KEY, String(Date.now() + 8 * 60 * 60 * 1000));
      window.dispatchEvent(new CustomEvent("admin-auth-changed"));
      return { success: true };
    }

    return { success: false, error: "Invalid admin passcode" };
  },

  async logout(): Promise<void> {
    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn("Supabase logout error:", err);
      }
    }
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_EXPIRY_KEY);
    window.dispatchEvent(new CustomEvent("admin-auth-changed"));
  },
};

export function useAdminAuth() {
  const [state, setState] = useState<AdminAuthState>({
    isAuthenticated: false,
    isLoading: true,
    authProvider: AuthManager.getProvider(),
    userEmail: null,
  });

  useEffect(() => {
    let mounted = true;

    const verify = async () => {
      const isAuth = await AuthManager.checkAuth();
      let email: string | null = null;

      if (isSupabaseConfigured() && supabase) {
        const { data } = await supabase.auth.getUser();
        email = data.user?.email || null;
      } else if (isAuth) {
        email = "admin@mohamed-folio.local";
      }

      if (mounted) {
        setState({
          isAuthenticated: isAuth,
          isLoading: false,
          authProvider: AuthManager.getProvider(),
          userEmail: email,
        });
      }
    };

    verify();

    const handleAuthChange = () => verify();
    window.addEventListener("admin-auth-changed", handleAuthChange);

    // If Supabase is active, listen to auth state changes
    let subscription: any = null;
    if (isSupabaseConfigured() && supabase) {
      const { data } = supabase.auth.onAuthStateChange(() => {
        verify();
      });
      subscription = data.subscription;
    }

    return () => {
      mounted = false;
      window.removeEventListener("admin-auth-changed", handleAuthChange);
      if (subscription) subscription.unsubscribe();
    };
  }, []);

  return {
    ...state,
    login: AuthManager.login,
    logout: AuthManager.logout,
  };
}

