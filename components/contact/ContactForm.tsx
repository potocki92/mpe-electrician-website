"use client";
import React, { useEffect, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, AlertCircle, CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { pl } from "date-fns/locale";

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

import { contactFormSchema, ContactFormData } from "./contactSchema";
import { useServices } from "@/hooks/useServices";
import { useContactSubmit } from "@/hooks/useContactSubmit";
import { PhotoUpload } from "./PhotoUpload";
import { ThankYouModal } from "./ThankYouModal";

export function ContactForm() {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      serviceType: "",
      message: "",
    },
  });

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { dbServices } = useServices(setValue);
  const { isSubmitting, isUploading, submitStatus, setSubmitStatus, onSubmit } =
    useContactSubmit();
  const [showModal, setShowModal] = React.useState(false);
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
  const handleFormSubmit = async (data: ContactFormData) => {
    await onSubmit(data);
    if (submitStatus !== "error") {
      setShowModal(true);
      reset();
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div
          className={`max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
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
          <div className="bg-background/50 backdrop-blur-xl border border-border/50 rounded-2xl p-6 sm:p-8 shadow-xl">
            <form
              onSubmit={handleSubmit(handleFormSubmit)}
              className="space-y-6"
            >
              {/* Imię */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Imię i nazwisko
                </label>
                <Input
                  {...register("name")}
                  placeholder="Jan Kowalski"
                  className="bg-background/50"
                />
                {errors.name && (
                  <p className="text-destructive text-xs mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Telefon & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Telefon
                  </label>
                  <Input
                    {...register("phone")}
                    type="tel"
                    placeholder="+48 123 456 789"
                    className="bg-background/50"
                  />
                  {errors.phone && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <Input
                    {...register("email")}
                    type="email"
                    placeholder="jan@example.com"
                    className="bg-background/50"
                  />
                  {errors.email && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Usługa & Data (Używamy Controller dla komponentów nienatywnych) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Rodzaj usługi
                  </label>
                  <Controller
                    control={control}
                    name="serviceType"
                    render={({ field }) => (
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger className="cursor-pointer bg-background/50">
                          <SelectValue placeholder="Wybierz usługę" />
                        </SelectTrigger>
                        <SelectContent>
                          {dbServices
                            .filter((s) => s.is_active)
                            .map((s) => (
                              <SelectItem
                                key={s.id}
                                value={s.title.toLowerCase()}
                              >
                                {s.title}
                              </SelectItem>
                            ))}
                          <SelectItem value="other">Inne</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.serviceType && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.serviceType.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Preferowana data
                  </label>
                  <Controller
                    control={control}
                    name="preferredDate"
                    render={({ field }) => (
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "cursor-pointer w-full justify-start text-left font-normal bg-background/50",
                              !field.value && "text-muted-foreground",
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value
                              ? format(field.value, "PPP", { locale: pl })
                              : "Wybierz datę"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date()}
                            initialFocus
                            locale={pl}
                          />
                        </PopoverContent>
                      </Popover>
                    )}
                  />
                </div>
              </div>

              {/* Zdjęcie (Controller) */}
              <Controller
                control={control}
                name="photo"
                render={({ field }) => (
                  <PhotoUpload value={field.value} onChange={field.onChange} />
                )}
              />

              {/* Wiadomość */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Wiadomość
                </label>
                <Textarea
                  {...register("message")}
                  rows={4}
                  className="bg-background/50 resize-none"
                />
              </div>

              {/* Submit */}
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting || isUploading}
                className="cursor-pointer w-full bg-primary text-primary-foreground"
              >
                {isSubmitting || isUploading ? (
                  "Wysyłanie..."
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" /> Wyślij zapytanie
                  </>
                )}
              </Button>

              {/* Error */}
              {submitStatus === "error" && (
                <div className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/30 rounded-xl text-destructive">
                  <AlertCircle className="w-5 h-5" />{" "}
                  <p>Wystąpił błąd. Spróbuj ponownie.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
