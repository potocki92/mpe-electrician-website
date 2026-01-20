"use client";

import React from "react";
import { useState, useEffect } from "react";
import {
  Lock,
  Unlock,
  RefreshCw,
  Eye,
  EyeOff,
  Phone,
  Mail,
  Calendar,
  ImageIcon,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/client";

interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  service_type: string;
  preferred_date: string | null;
  message: string | null;
  photo_url: string | null;
  status: string;
  created_at: string;
}

const ADMIN_PASSWORD = "admin123"; // In production, use proper authentication

const serviceTypeLabels: Record<string, string> = {
  wiring: "Układanie przewodów",
  "sockets-lamps": "Montaż osprzętu",
  installation: "Instalacje od podstaw",
  modernization: "Modernizacja",
  renovation: "Wsparcie remontowe",
  other: "Inne",
};

const statusColors: Record<string, string> = {
  new: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  contacted: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  completed: "bg-green-500/20 text-green-400 border-green-500/30",
};

const statusLabels: Record<string, string> = {
  new: "Nowy",
  contacted: "Skontaktowano",
  completed: "Zakończono",
};

export function AdminView() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError("");
      fetchLeads();
    } else {
      setError("Nieprawidłowe hasło");
    }
  };

  const fetchLeads = async () => {
    setIsLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setLeads(data || []);
    } catch {
      console.error("Error fetching leads");
    } finally {
      setIsLoading(false);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("leads")
        .update({ status: newStatus })
        .eq("id", id);

      if (error) throw error;
      fetchLeads();
    } catch {
      console.error("Error updating status");
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchLeads();
    }
  }, [isAuthenticated]);

  if (!isVisible) {
    return (
      <section className="py-12 bg-background border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Button
            variant="ghost"
            onClick={() => setIsVisible(true)}
            className="text-muted-foreground hover:text-foreground"
          >
            <Lock className="w-4 h-4 mr-2" />
            Panel administracyjny
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-background border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
            {isAuthenticated ? (
              <Unlock className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            ) : (
              <Lock className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground" />
            )}
            <span className="hidden sm:inline">Panel administracyjny</span>
            <span className="sm:hidden">Panel admin</span>
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setIsVisible(false);
              setIsAuthenticated(false);
              setPassword("");
            }}
            className="text-muted-foreground"
          >
            Zamknij
          </Button>
        </div>

        {!isAuthenticated ? (
          /* Login Form */
          <form onSubmit={handleLogin} className="max-w-sm mx-auto space-y-4">
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Wprowadź hasło administratora"
                className="bg-card border-border pr-10"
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
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Zaloguj
            </Button>
          </form>
        ) : (
          /* Leads Display */
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <p className="text-sm text-muted-foreground">
                Znaleziono {leads.length} zgłoszeń
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={fetchLeads}
                disabled={isLoading}
              >
                <RefreshCw
                  className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`}
                />
                Odśwież
              </Button>
            </div>

            {/* Mobile-friendly card layout */}
            <div className="space-y-4">
              {leads.length === 0 ? (
                <div className="text-center text-muted-foreground py-12 border border-border rounded-lg bg-card">
                  Brak zgłoszeń
                </div>
              ) : (
                leads.map((lead) => (
                  <div
                    key={lead.id}
                    className="bg-card border border-border rounded-xl p-4 sm:p-6 space-y-4"
                  >
                    {/* Header row */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-foreground text-lg">
                          {lead.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {serviceTypeLabels[lead.service_type] ||
                            lead.service_type}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className={statusColors[lead.status]}
                      >
                        {statusLabels[lead.status]}
                      </Badge>
                    </div>

                    {/* Contact info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a
                        href={`tel:${lead.phone}`}
                        className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors p-2 bg-background rounded-lg"
                      >
                        <Phone className="w-4 h-4 text-primary" />
                        {lead.phone}
                      </a>
                      <a
                        href={`mailto:${lead.email}`}
                        className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors p-2 bg-background rounded-lg truncate"
                      >
                        <Mail className="w-4 h-4 text-primary" />
                        <span className="truncate">{lead.email}</span>
                      </a>
                    </div>

                    {/* Details row */}
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>
                          Zgłoszenie:{" "}
                          {new Date(lead.created_at).toLocaleDateString(
                            "pl-PL"
                          )}
                        </span>
                      </div>
                      {lead.preferred_date && (
                        <div className="flex items-center gap-2 text-primary">
                          <Calendar className="w-4 h-4" />
                          <span>
                            Pref:{" "}
                            {new Date(lead.preferred_date).toLocaleDateString(
                              "pl-PL"
                            )}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Message */}
                    {lead.message && (
                      <div className="bg-background rounded-lg p-3">
                        <p className="text-sm text-muted-foreground">
                          {lead.message}
                        </p>
                      </div>
                    )}

                    {/* Photo link */}
                    {lead.photo_url && (
                      <a
                        href={lead.photo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                      >
                        <ImageIcon className="w-4 h-4" />
                        Zobacz załączone zdjęcie
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    {/* Status selector */}
                    <div className="flex items-center gap-3 pt-2 border-t border-border">
                      <span className="text-sm text-muted-foreground">
                        Status:
                      </span>
                      <select
                        value={lead.status}
                        onChange={(e) => updateStatus(lead.id, e.target.value)}
                        className="flex-1 sm:flex-none text-sm px-3 py-2 rounded-lg border border-border bg-background text-foreground"
                      >
                        <option value="new">Nowy</option>
                        <option value="contacted">Skontaktowano</option>
                        <option value="completed">Zakończono</option>
                      </select>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
