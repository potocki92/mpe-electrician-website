import { Textarea } from "@/components/ui/textarea";
import { ContactRegisteFormProps } from "@/types/types";

export const ContactMessage = ({
  register
}: ContactRegisteFormProps) => {
  return (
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
  );
};
