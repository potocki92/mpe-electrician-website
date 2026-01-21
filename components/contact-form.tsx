"use client";

import React from "react";
import { useState, useRef, useEffect } from "react";
import {
  CalendarIcon,
  Send,
  CheckCircle,
  AlertCircle,
  Upload,
  X,
  ImageIcon,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { pl } from "date-fns/locale";
import { createClient } from "@/lib/supabase/client";
import { getServices } from "@/lib/supabase/services-queries";

const serviceTypes = [
  { value: "mounting", label: "Montaż osprzętu (gniazdka, łączniki)" },
  { value: "installation", label: "Układanie instalacji" },
  { value: "switchboard", label: "Modernizacja rozdzielni" },
  { value: "led", label: "Oświetlenie LED" },
  { value: "other", label: "Inne" },
];

// Thank You Modal Component
function ThankYouModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-card border border-border rounded-2xl p-8 max-w-md w-full shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        {/* Content */}
        <div className="text-center">
          {/* Success icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-green-500/20 blur-xl rounded-full" />
              <div className="relative bg-green-500/10 border border-green-500/30 p-4 rounded-full">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-foreground mb-2">
            Dziękuję za zgłoszenie!
          </h3>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Potwierdzenie wysłano na Twój e-mail.
            <br />
            <span className="text-primary font-medium">
              Mateusz z MPE odezwie się do 24h.
            </span>
          </p>

          <Button
            onClick={onClose}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
          >
            Zamknij
          </Button>
        </div>

        {/* Decorative sparkles */}
        <Sparkles className="absolute top-6 left-6 w-5 h-5 text-primary/30" />
        <Sparkles className="absolute bottom-6 right-6 w-4 h-4 text-primary/20" />
      </div>
    </div>
  );
}

export function ContactForm() {
  const [dbServices, setDbServices] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [showModal, setShowModal] = useState(false);
  const [date, setDate] = useState<Date>();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    serviceType: "",
    message: "",
  });
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const loadServices = async () => {
      try {
        // Tu używamy funkcji z services-queries.ts
        const services = await getServices();
        if (services) {
          setDbServices(services);
        }
      } catch (error) {
        console.error("Błąd pobierania usług:", error);
      }
    };
    loadServices();
  }, []);
  useEffect(() => {
    const handleServiceSelect = (event: any) => {
      // Odbieramy wartość wysłaną z Services.tsx
      if (event.detail?.serviceValue) {
        setFormData((prev) => ({
          ...prev,
          serviceType: event.detail.serviceValue, // Ustawiamy w formularzu
        }));
      }
    };

    window.addEventListener("selectService", handleServiceSelect);
    return () =>
      window.removeEventListener("selectService", handleServiceSelect);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Listen for service selection from Services component
  useEffect(() => {
    const handleServiceSelect = (
      event: CustomEvent<{ serviceValue: string; serviceTitle: string }>,
    ) => {
      setFormData((prev) => ({
        ...prev,
        serviceType: event.detail.serviceValue,
      }));
    };

    window.addEventListener(
      "selectService",
      handleServiceSelect as EventListener,
    );
    return () => {
      window.removeEventListener(
        "selectService",
        handleServiceSelect as EventListener,
      );
    };
  }, []);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Proszę wybrać plik obrazu (JPG, PNG, etc.)");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("Plik jest za duży. Maksymalny rozmiar to 5MB.");
        return;
      }
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setPhotoFile(null);
    setPhotoPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const uploadPhoto = async (): Promise<string | null> => {
    if (!photoFile) return null;

    setIsUploading(true);
    try {
      const supabase = createClient();
      const fileExt = photoFile.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

      const { error } = await supabase.storage
        .from("lead-photos")
        .upload(fileName, photoFile);

      if (error) {
        console.error("Upload error:", error);
        return null;
      }

      const { data: urlData } = supabase.storage
        .from("lead-photos")
        .getPublicUrl(fileName);

      return urlData.publicUrl;
    } catch (error) {
      console.error("Photo upload failed:", error);
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  const sendEmailNotification = async (leadData: {
    name: string;
    phone: string;
    email: string;
    serviceType: string;
    preferredDate: string | null;
    message: string;
    photoUrl: string | null;
  }) => {
    try {
      await fetch("/api/send-notification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lead: leadData }),
      });
    } catch (error) {
      console.error("Email notification failed:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const photoUrl = await uploadPhoto();
      const supabase = createClient();
      const preferredDate = date?.toISOString().split("T")[0] || null;

      const { error } = await supabase.from("leads").insert({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        service_type: formData.serviceType,
        preferred_date: preferredDate,
        message: formData.message,
        photo_url: photoUrl,
      });

      if (error) throw error;

      sendEmailNotification({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        serviceType: formData.serviceType,
        preferredDate: preferredDate
          ? format(date!, "d MMMM yyyy", { locale: pl })
          : null,
        message: formData.message,
        photoUrl: photoUrl,
      });

      setSubmitStatus("success");
      setShowModal(true);
      setFormData({
        name: "",
        phone: "",
        email: "",
        serviceType: "",
        message: "",
      });
      setDate(undefined);
      removePhoto();
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <ThankYouModal isOpen={showModal} onClose={() => setShowModal(false)} />

      <section
        ref={sectionRef}
        id="contact"
        className="py-24 bg-card relative overflow-hidden"
      >
        {/* Background accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div
          className={`max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Section header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary font-medium mb-4">
              Rezerwacja
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Zarezerwuj <span className="text-primary">termin</span>
            </h2>
            <p className="text-muted-foreground">
              Wypełnij formularz, a skontaktuję się z Tobą w ciągu 24 godzin.
            </p>
          </div>

          {/* Form with glassmorphism */}
          <div className="bg-background/50 backdrop-blur-xl border border-border/50 rounded-2xl p-6 sm:p-8 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Imię i nazwisko
                </label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Jan Kowalski"
                  className="bg-background/50 border-border focus:border-primary focus:ring-primary"
                />
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Telefon
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+48 123 456 789"
                    className="bg-background/50 border-border focus:border-primary focus:ring-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="jan@example.com"
                    className="bg-background/50 border-border focus:border-primary focus:ring-primary"
                  />
                </div>
              </div>

              {/* Service Type & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Rodzaj usługi
                  </label>
                  <Select
                    value={formData.serviceType}
                    onValueChange={(value) =>
                      setFormData({ ...formData, serviceType: value })
                    }
                  >
                    <SelectTrigger className="bg-background/50 border-border">
                      <SelectValue placeholder="Wybierz usługę" />
                    </SelectTrigger>
                    <SelectContent>
                      {dbServices
                        .filter((s) => s.is_active)
                        .map((service) => (
                          <SelectItem
                            key={service.id}
                            value={service.title.toLowerCase()} // Value musi być z małej litery, żeby pasowało do eventu
                          >
                            {service.title}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Preferowana data
                  </label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal bg-background/50 border-border cursor-pointer",
                          !date && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date
                          ? format(date, "PPP", { locale: pl })
                          : "Wybierz datę"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        locale={pl}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {/* Photo Upload */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Zdjęcie instalacji (opcjonalnie)
                </label>
                <p className="text-xs text-muted-foreground mb-3">
                  Możesz załączyć zdjęcie obecnej instalacji elektrycznej, aby
                  ułatwić wycenę.
                </p>

                {!photoPreview ? (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
                  >
                    <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">
                      Kliknij, aby dodać zdjęcie
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      JPG, PNG do 5MB
                    </p>
                  </div>
                ) : (
                  <div className="relative border border-border rounded-xl overflow-hidden">
                    <img
                      src={photoPreview || "/placeholder.svg"}
                      alt="Podgląd zdjęcia"
                      className="w-full h-48 object-cover"
                    />
                    <button
                      type="button"
                      onClick={removePhoto}
                      className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm p-2 rounded-full hover:bg-background transition-colors"
                    >
                      <X className="w-4 h-4 text-foreground" />
                    </button>
                    <div className="absolute bottom-2 left-2 flex items-center gap-2 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      <ImageIcon className="w-4 h-4 text-primary" />
                      <span className="text-xs text-foreground">
                        {photoFile?.name}
                      </span>
                    </div>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Wiadomość (opcjonalnie)
                </label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Opisz krótko, czego potrzebujesz..."
                  rows={4}
                  className="bg-background/50 border-border focus:border-primary focus:ring-primary resize-none"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting || isUploading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 cursor-pointer"
              >
                {isSubmitting || isUploading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    {isUploading ? "Przesyłanie zdjęcia..." : "Wysyłanie..."}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-5 h-5" />
                    Wyślij zapytanie
                  </span>
                )}
              </Button>

              {/* Error message */}
              {submitStatus === "error" && (
                <div className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/30 rounded-xl text-destructive">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <p>
                    Wystąpił błąd. Spróbuj ponownie lub skontaktuj się
                    telefonicznie.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
