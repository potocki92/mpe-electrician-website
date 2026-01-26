import { UseFormRegister, FieldErrors } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { ContactFormData } from "../contactSchema";

interface ContactPersonalDetailsProps {
  register: UseFormRegister<ContactFormData>;
  errors: FieldErrors<ContactFormData>;
}

export function ContactPersonalDetails({
  register,
  errors,
}: ContactPersonalDetailsProps) {
  return (
    <div className="space-y-6">
      {/* Imię */}
      <div>
        <label className="text-sm font-semibold text-white/70 block mb-2">
          Imię i nazwisko
        </label>
        <Input
          {...register("name")}
          placeholder="Jan Kowalski"
          className="bg-background/50 border-white/10 focus:border-yellow-500/50 transition-colors"
        />
        {errors.name && (
          <p className="text-destructive text-xs mt-1 animate-in slide-in-from-top-1">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Telefon */}
        <div>
          <label className="text-sm font-semibold text-white/70 block mb-2">
            Telefon
          </label>
          <Input
            {...register("phone")}
            type="tel"
            placeholder="+48 123 456 789"
            className="bg-background/50 border-white/10 focus:border-yellow-500/50 transition-colors"
          />
          {errors.phone && (
            <p className="text-destructive text-xs mt-1 animate-in slide-in-from-top-1">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="text-sm font-semibold text-white/70 block mb-2">
            Email
          </label>
          <Input
            {...register("email")}
            type="email"
            placeholder="jan@example.com"
            className="bg-background/50 border-white/10 focus:border-yellow-500/50 transition-colors"
          />
          {errors.email && (
            <p className="text-destructive text-xs mt-1 animate-in slide-in-from-top-1">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
