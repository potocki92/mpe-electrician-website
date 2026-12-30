"use client";

import { useEffect } from "react";
import { LoginForm } from "@/components/admin/LoginForm";
import { useAdminAuth } from "@/hooks/useAdminAuth";

export default function AdminLoginPage() {
  const { user, login, error, isLoading } = useAdminAuth();
  useEffect(() => {
    if (user) window.location.replace("/admin"+window.location.search);
  }, [user]);

  return <LoginForm onLogin={login} error={error ?? ""} isLoading={isLoading || Boolean(user)} />;
}
