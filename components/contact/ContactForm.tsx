"use client";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useServiceContext } from "@/context/ServiceContext";
import { useServices } from "@/hooks/useServices";
import { contactFormSchema, ContactFormData } from "./contactSchema";
import { useContactSubmit } from "@/hooks/useContactSubmit";
import { ThankYouModal } from "./ThankYouModal";

// Import mniejszych komponentów
import { ContactPersonalDetails } from "./form-parts/ContactPersonalDetails";
import { ContactServiceSelect } from "./form-parts/ContactServiceSelect";
import { ContactPhotoUpload } from "./form-parts/ContactPhotoUpload";

export function ContactForm() {
  const { selectedServices, toggleService, setServices } = useServiceContext();
  const { services } = useServices();
  const [showModal, setShowModal] = useState(false);

  // Logika wysyłania formularza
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

  const messageValue = watch("message") || "";

  // 1. Synchronizacja Context -> Formularz (kiedy user klika w cenniku)
  useEffect(() => {
    setValue("serviceType", selectedServices, { shouldValidate: true });
  }, [selectedServices, setValue]);

  // 2. Inteligentne generowanie treści wiadomości
  useEffect(() => {
    const prefixMarker = "Dzień dobry, proszę o wycenę następujących usług:";
    const serviceList =
      selectedServices.length > 0
        ? `${prefixMarker} ${selectedServices.join(", ")}.`
        : "";

    const userPart = messageValue.includes(prefixMarker)
      ? messageValue.split("\n\n")[1] || ""
      : messageValue;

    const newMessage = serviceList ? `${serviceList}\n\n${userPart}` : userPart;

    if (newMessage !== messageValue) {
      setValue("message", newMessage);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedServices]);

  const onSubmitHandler = async (data: ContactFormData) => {
    try {
      const success = await onSubmit(data);
      if (success) {
        setShowModal(true);
        reset();
        setServices([]); // Czyścimy kontekst usług po wysłaniu
      }
    } catch (err) {
      console.error("Submit error:", err);
      setSubmitStatus("error");
    }
  };

  return (
    <>
      <ThankYouModal isOpen={showModal} onClose={() => setShowModal(false)} />

      <section className="max-w-2xl mx-auto p-8 mb-15 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm shadow-2xl">
        <form onSubmit={handleSubmit(onSubmitHandler)} className="space-y-8">
          {/* Sekcja 1: Dane kontaktowe */}
          <ContactPersonalDetails register={register} errors={errors} />

          {/* Sekcja 2: Wybór usług */}
          <ContactServiceSelect
            services={services}
            selectedServices={selectedServices}
            toggleService={toggleService}
            errors={errors}
          />

          {/* Sekcja 3: Zdjęcie */}
          <Controller
            control={control}
            name="photo"
            render={({ field }) => (
              <ContactPhotoUpload
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />

          {/* Sekcja 4: Wiadomość */}
          <div>
            <label className="text-sm font-semibold text-white/70 block mb-2">
              Wiadomość
            </label>
            <Textarea
              {...register("message")}
              placeholder="Opisz dodatkowe szczegóły zlecenia..."
              className="bg-black/20 border-white/10 rounded-xl min-h-[150px] focus:border-yellow-500/50 transition-all resize-none"
            />
          </div>

          {/* Przycisk wysyłania */}
          <Button
            type="submit"
            disabled={isSubmitting || isUploading}
            className="w-full bg-yellow-500 text-black hover:bg-yellow-400 font-black uppercase text-xs py-7 rounded-xl shadow-[0_10px_30px_rgba(234,179,8,0.2)] transition-all hover:scale-[1.01] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting || isUploading ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></span>
                Przetwarzanie...
              </span>
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" /> Wyślij darmową wycenę
              </>
            )}
          </Button>

          {/* Obsługa błędów wysyłki */}
          {submitStatus === "error" && (
            <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500 animate-in fade-in slide-in-from-bottom-2">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <p className="text-sm font-medium">
                Wystąpił błąd podczas wysyłania. Spróbuj ponownie.
              </p>
            </div>
          )}
        </form>
      </section>
    </>
  );
}
