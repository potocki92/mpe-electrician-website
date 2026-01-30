"use client";
import React from "react";
import { Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/brand";
import Link from "next/link";

interface LoginFormProps {
  password: string;
  setPassword: (val: string) => void;
  showPassword: boolean;
  setShowPassword: (val: boolean) => void;
  error: string;
  isLoading: boolean;
  onLogin: (e: React.FormEvent) => void;
}

export function LoginForm({
  password,
  setPassword,
  showPassword,
  setShowPassword,
  error,
  isLoading,
  onLogin,
}: LoginFormProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Avatar />
          <h1 className="text-2xl font-bold text-foreground">
            Panel Administracyjny
          </h1>
          <p className="text-muted-foreground">MPE Instalacje Elektryczne</p>
        </div>

        <form
          onSubmit={onLogin}
          className="bg-card border border-border rounded-2xl p-6 space-y-4"
        >
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground text-center">
              Zaloguj jako:{" "}
              <span className="font-semibold text-primary">
                mateusz.potocki92@gmail.com
              </span>
            </p>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Wprowadź hasło administratora"
                className="bg-background border-border pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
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
            className="relative z-10 cursor-pointer w-full"
            disabled={isLoading}
          >
            <Lock className="w-4 h-4 mr-2" />
            {isLoading ? "Logowanie..." : "Zaloguj"}
          </Button>
        </form>

        <div className="relative z-10 text-center mt-6">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4 inline mr-1" />
            Powrót do strony głównej
          </Link>
        </div>
      </div>
    </div>
  );
}
