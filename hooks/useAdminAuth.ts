"use client";

import type { User } from "@supabase/supabase-js";
import { useState, useEffect, useCallback } from "react";

import {
  getAdminSession,
  signInAdmin,
  signOutAdmin,
} from "@/lib/supabase/admin-queries";

/**
 * Represents admin authentication state and actions.
 */
interface UseAdminAuthReturn {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (password: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

/**
 * React hook responsible for handling admin authentication state.
 *
 * Responsibilities:
 * - Checks existing admin session on mount
 * - Provides login/logout actions
 * - Manages loading and error states
 *
 * ⚠️ Note:
 * Admin authorization logic (email validation) should be enforced server-side.
 *
 * @returns Authentication state and actions
 *
 * @example
 * const { login, logout, isAuthenticated } = useAdminAuth();
 */
export const useAdminAuth = (): UseAdminAuthReturn => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Checks if there is an active admin session.
   */
  const checkSession = useCallback(async () => {
    try {
      const session = await getAdminSession();

      if (session?.user) {
        setUser(session.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error("Session check failed:", err);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  /**
   * Attempts to log in admin user using password.
   *
   * @param password - Admin password
   */
  const login = async (password: string): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const loggedInUser = await signInAdmin(password);

      if (!loggedInUser) {
        throw new Error("Authentication failed");
      }

      setUser(loggedInUser);
    } catch (err) {
      setUser(null);
      setError("Nie udało się zalogować. Sprawdź hasło i spróbuj ponownie.");
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Logs out the current admin user.
   */
  const logout = async (): Promise<void> => {
    setIsLoading(true);

    try {
      await signOutAdmin();
      setUser(null);
      window.location.replace("/admin/login");
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Clears current authentication error.
   */
  const clearError = () => {
    setError(null);
  };

  return {
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    error,
    login,
    logout,
    clearError,
  };
};
