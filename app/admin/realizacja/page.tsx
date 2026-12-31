"use client";
import Link from "next/link";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { Logistics } from "@/components/admin/Logistics";
export default function Page() {
  const { user, isLoading } = useAdminAuth();
  if (!user)
    return (
      <div className="p-8">
        {isLoading ? (
          "Sprawdzam dostęp…"
        ) : (
          <Link href="/admin/login">Zaloguj się</Link>
        )}
      </div>
    );
  return <Logistics />;
}
