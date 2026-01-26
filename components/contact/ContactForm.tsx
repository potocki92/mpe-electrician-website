"use client";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, Check, ChevronDown, X, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useServiceContext } from "@/context/ServiceContext";
import { useServices } from "@/hooks/useServices";
import { contactFormSchema, ContactFormData } from "./contactSchema";
import { useContactSubmit } from "@/hooks/useContactSubmit";
import { PhotoUpload } from "./PhotoUpload";
import { ThankYouModal } from "./ThankYouModal";
import { Input } from "../ui/input";

export function ContactForm() {
  const { selectedServices, toggleService, setServices } = useServiceContext();
  const { services } = useServices();
  const [showModal, setShowModal] = useState(false);
  const { isSubmitting, isUploading, submitStatus, setSubmitStatus, onSubmit } =
    useContactSubmit();

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      serviceType: [],
      message: "",
    },
  });
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      console.log("Błędy walidacji:", errors);
    }
  }, [errors]);
  const messageValue = watch("message") || "";

  // 1. Gdy zmienia się Context (kliknięcie w cenniku), aktualizuj pole w RHF
  useEffect(() => {
    setValue("serviceType", selectedServices, { shouldValidate: true });
  }, [selectedServices, setValue]);

  // 2. Automatyczna aktualizacja treści wiadomości (Punkt 4 Twojej prośby)
  useEffect(() => {
    const prefixMarker = "Dzień dobry, proszę o wycenę następujących usług:";
    const serviceList =
      selectedServices.length > 0
        ? `${prefixMarker} ${selectedServices.join(", ")}.`
        : "";

    // Pobierz resztę wiadomości napisaną przez klienta (usuwamy nasz prefix jeśli istnieje)
    const userPart = messageValue.includes(prefixMarker)
      ? messageValue.split("\n\n")[1] || ""
      : messageValue;

    const newMessage = serviceList ? `${serviceList}\n\n${userPart}` : userPart;

    // Zapobiegamy pętli nieskończonej - aktualizujemy tylko gdy tekst się faktycznie różni
    if (newMessage !== messageValue) {
      setValue("message", newMessage);
    }
  }, [selectedServices]);
  const onSubmitHandler = async (data: ContactFormData) => {
  try {
    const success = await onSubmit(data);

    if (success) {
      setShowModal(true);
      reset();
      setServices([]);
    }
  } catch (err) {
    console.error("Submit error:", err);
    setSubmitStatus("error");
  }
};
  return (
    <>
      <ThankYouModal isOpen={showModal} onClose={() => setShowModal(false)} />
      <section
        id="contact"
        className="max-w-2xl mx-auto p-8 mb-15 bg-white/5 border border-white/10 rounded-3xl"
      >
        <form
          onSubmit={handleSubmit(onSubmitHandler)}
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
          {/* SELEKTOR USŁUG */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-white/70">
              Interesujące mnie usługi:
            </label>
            <Popover>
              <PopoverTrigger asChild>
                <div className="flex min-h-[55px] w-full items-center justify-between rounded-xl border border-white/10 bg-black/20 px-4 py-2 cursor-pointer hover:border-yellow-500/50 transition-all">
                  <div className="flex flex-wrap gap-1">
                    {selectedServices.length > 0 ? (
                      selectedServices.map((s) => (
                        <Badge
                          key={s}
                          className="bg-yellow-500 text-black hover:bg-yellow-600 font-bold border-none"
                        >
                          {s}{" "}
                          <X
                            className="w-3 h-3 ml-1 cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleService(s);
                            }}
                          />
                        </Badge>
                      ))
                    ) : (
                      <span className="text-white/20 text-sm">
                        Wybierz usługi powyżej lub tutaj...
                      </span>
                    )}
                  </div>
                  <ChevronDown className="w-4 h-4 text-white/20" />
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-[var(--radix-popover-trigger-width)] bg-[#121212] border-white/10 p-2 shadow-2xl">
                <div className="max-h-64 overflow-y-auto custom-scrollbar">
                  {services.map((s) => (
                    <div
                      key={s.id}
                      onClick={() => toggleService(s.title)}
                      className={cn(
                        "flex items-center justify-between p-3 mb-1 rounded-lg text-sm cursor-pointer transition-colors",
                        selectedServices.includes(s.title)
                          ? "bg-yellow-500/20 text-yellow-500 font-bold"
                          : "text-white/60 hover:bg-white/5",
                      )}
                    >
                      {s.title}{" "}
                      {selectedServices.includes(s.title) && (
                        <Check className="w-4 h-4" />
                      )}
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
            {errors.serviceType && (
              <p className="text-xs text-destructive">
                {errors.serviceType.message as string}
              </p>
            )}
          </div>
          <Controller
            control={control}
            name="photo"
            render={({ field }) => (
              <PhotoUpload value={field.value} onChange={field.onChange} />
            )}
          />
          <div>
            <label className="black text-sm font-medium text-foreground">
              Wiadomość
            </label>
            <Textarea
              {...register("message")}
              placeholder="Napisz coś więcej o swoim zleceniu..."
              className="bg-black/20 border-white/10 rounded-xl min-h-[150px] focus:border-yellow-500/50"
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting || isUploading}
            className="cursor-pointer w-full bg-yellow-500 text-black hover:bg-yellow-600 font-black uppercase text-xs py-7 rounded-xl shadow-[0_10px_30px_rgba(234,179,8,0.2)]"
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
      </section>
    </>
  );
}
