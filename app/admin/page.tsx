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
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  ArrowLeft,
  Settings,
  Users,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import Image from "next/image";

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

interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
}

const ADMIN_PASSWORD = "admin123";

const serviceTypeLabels: Record<string, string> = {
  mounting: "Montaż osprzętu",
  installation: "Układanie instalacji",
  switchboard: "Modernizacja rozdzielni",
  led: "Oświetlenie LED",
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

// Default services data (simulated - in production would come from database)
const defaultServices: Service[] = [
  {
    id: "1",
    title: "Montaż osprzętu",
    description: "Precyzyjny montaż gniazdek, włączników i innych elementów",
    price: "od 150 zł",
  },
  {
    id: "2",
    title: "Układanie instalacji",
    description: "Profesjonalne prowadzenie instalacji elektrycznych",
    price: "od 500 zł",
  },
  {
    id: "3",
    title: "Modernizacja rozdzielni",
    description: "Wymiana starych rozdzielni na nowoczesne rozwiązania",
    price: "od 800 zł",
  },
  {
    id: "4",
    title: "Oświetlenie LED",
    description: "Montaż energooszczędnego oświetlenia LED",
    price: "od 200 zł",
  },
];

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [services, setServices] = useState<Service[]>(defaultServices);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"leads" | "services">("leads");
  const [editingService, setEditingService] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    price: "",
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [newService, setNewService] = useState({
    title: "",
    description: "",
    price: "",
  });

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

  const startEditing = (service: Service) => {
    setEditingService(service.id);
    setEditForm({
      title: service.title,
      description: service.description,
      price: service.price,
    });
  };

  const saveEdit = (id: string) => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              title: editForm.title,
              description: editForm.description,
              price: editForm.price,
            }
          : s,
      ),
    );
    setEditingService(null);
  };

  const deleteService = (id: string) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  const addNewService = () => {
    if (newService.title && newService.description && newService.price) {
      setServices((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          ...newService,
        },
      ]);
      setNewService({ title: "", description: "", price: "" });
      setShowAddForm(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchLeads();
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-card border border-border rounded-2xl mb-4">
              <Image src="/images/b.png" alt="MPE" width={48} height={48} />
            </div>
            <h1 className="text-2xl font-bold text-foreground">
              Panel Administracyjny
            </h1>
            <p className="text-muted-foreground">MPE Instalacje Elektryczne</p>
          </div>

          {/* Login form */}
          <form
            onSubmit={handleLogin}
            className="bg-card border border-border rounded-2xl p-6 space-y-4"
          >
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
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Lock className="w-4 h-4 mr-2" />
              Zaloguj
            </Button>
          </form>

          <div className="text-center mt-6">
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

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Image src="/images/logo.png" alt="MPE" width={40} height={40} />
              <div>
                <h1 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <Unlock className="w-5 h-5 text-primary" />
                  Panel Administracyjny
                </h1>
                <p className="text-xs text-muted-foreground">
                  MPE Instalacje Elektryczne
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Strona główna
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsAuthenticated(false);
                  setPassword("");
                }}
              >
                Wyloguj
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-border pb-4">
          <Button
            variant={activeTab === "leads" ? "default" : "ghost"}
            onClick={() => setActiveTab("leads")}
            className={
              activeTab === "leads" ? "bg-primary text-primary-foreground" : ""
            }
          >
            <Users className="w-4 h-4 mr-2" />
            Zgłoszenia
            <Badge variant="secondary" className="ml-2">
              {leads.length}
            </Badge>
          </Button>
          <Button
            variant={activeTab === "services" ? "default" : "ghost"}
            onClick={() => setActiveTab("services")}
            className={
              activeTab === "services"
                ? "bg-primary text-primary-foreground"
                : ""
            }
          >
            <Settings className="w-4 h-4 mr-2" />
            Usługi
          </Button>
        </div>

        {/* Leads Tab */}
        {activeTab === "leads" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">
                Odebrane zgłoszenia
              </h2>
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

            {leads.length === 0 ? (
              <div className="text-center text-muted-foreground py-12 border border-border rounded-lg bg-card">
                <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Brak zgłoszeń</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {leads.map((lead) => (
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
                            "pl-PL",
                          )}
                        </span>
                      </div>
                      {lead.preferred_date && (
                        <div className="flex items-center gap-2 text-primary">
                          <Calendar className="w-4 h-4" />
                          <span>
                            Pref:{" "}
                            {new Date(lead.preferred_date).toLocaleDateString(
                              "pl-PL",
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
                ))}
              </div>
            )}
          </div>
        )}

        {/* Services Tab */}
        {activeTab === "services" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">
                Zarządzaj usługami
              </h2>
              <Button
                onClick={() => setShowAddForm(true)}
                className="bg-primary text-primary-foreground"
              >
                <Plus className="w-4 h-4 mr-2" />
                Dodaj usługę
              </Button>
            </div>

            {/* Add new service form */}
            {showAddForm && (
              <div className="bg-card border border-primary/30 rounded-xl p-6 space-y-4">
                <h3 className="font-semibold text-foreground">Nowa usługa</h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  <Input
                    placeholder="Nazwa usługi"
                    value={newService.title}
                    onChange={(e) =>
                      setNewService({ ...newService, title: e.target.value })
                    }
                    className="bg-background"
                  />
                  <Input
                    placeholder="Cena (np. od 150 zł)"
                    value={newService.price}
                    onChange={(e) =>
                      setNewService({ ...newService, price: e.target.value })
                    }
                    className="bg-background"
                  />
                  <div className="sm:col-span-1 flex gap-2">
                    <Button
                      onClick={addNewService}
                      className="bg-primary text-primary-foreground flex-1"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Zapisz
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => setShowAddForm(false)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <Textarea
                  placeholder="Opis usługi"
                  value={newService.description}
                  onChange={(e) =>
                    setNewService({
                      ...newService,
                      description: e.target.value,
                    })
                  }
                  className="bg-background"
                  rows={2}
                />
              </div>
            )}

            {/* Services list */}
            <div className="grid gap-4">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="bg-card border border-border rounded-xl p-4 sm:p-6"
                >
                  {editingService === service.id ? (
                    <div className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Input
                          value={editForm.title}
                          onChange={(e) =>
                            setEditForm({ ...editForm, title: e.target.value })
                          }
                          className="bg-background font-semibold"
                        />
                        <Input
                          value={editForm.price}
                          onChange={(e) =>
                            setEditForm({ ...editForm, price: e.target.value })
                          }
                          className="bg-background"
                        />
                      </div>
                      <Textarea
                        value={editForm.description}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            description: e.target.value,
                          })
                        }
                        className="bg-background"
                        rows={2}
                      />
                      <div className="flex gap-2">
                        <Button
                          onClick={() => saveEdit(service.id)}
                          className="bg-primary text-primary-foreground"
                        >
                          <Save className="w-4 h-4 mr-2" />
                          Zapisz
                        </Button>
                        <Button
                          variant="ghost"
                          onClick={() => setEditingService(null)}
                        >
                          Anuluj
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Image
                            src="/images/logo.png"
                            alt="MPE"
                            width={32}
                            height={32}
                            className="opacity-70"
                          />
                          <h3 className="font-semibold text-foreground">
                            {service.title}
                          </h3>
                          <Badge variant="secondary" className="text-primary">
                            {service.price}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {service.description}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => startEditing(service)}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteService(service.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
