// components/admin/LoginForm.tsx
"use client";
import React, { useState } from "react"; // Dodajemy useState
import { Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Brand } from "../brand";

interface LoginFormProps {
  error: string;
  isLoading: boolean;
  onLogin: (password: string) => void;
}

export function LoginForm({ error, isLoading, onLogin }: LoginFormProps) {
  // Stan przeniesiony z AdminPage do wewnątrz komponentu
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(password);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Brand />
          <h1 className="text-2xl font-bold text-foreground">
            Panel Administracyjny
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-card border border-border rounded-2xl p-6 space-y-4"
        >
          <div className="space-y-2">
            <label className="text-sm font-medium">Hasło</label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Wprowadź hasło"
                className="bg-background pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-sm text-destructive text-center">{error}</p>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading || !password}
          >
            <Lock className="w-4 h-4 mr-2" />
            {isLoading ? "Logowanie..." : "Zaloguj"}
          </Button>
        </form>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="w-4 h-4 inline mr-1" /> Powrót do strony
          </Link>
        </div>
      </div>
    </div>
  );
}
