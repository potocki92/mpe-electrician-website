"use client";
import { useState, useEffect, useCallback } from "react";

import {
  getAdminSession,
  signInAdmin,
  signOutAdmin,
} from "@/lib/supabase/admin-queries";

export const useAdminAuth = () => {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const checkSession = useCallback(async () => {
    const session = await getAdminSession();
    if (session?.user?.email === process.env.NEXT_PUBLIC_ADMIN_EMAIL) {
      setUser(session?.user);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const login = async (password: string) => {
    setIsLoading(true);
    try {
      const loggedInUser = await signInAdmin(password);
      if (loggedInUser) setUser(loggedInUser);
    } catch (err) {
      setError("Nieprawidłowe hasło");
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    await signOutAdmin();
    setUser(null);
  };

  return { user, isLoading, error, login, logout, setError };
};
