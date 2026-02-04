import { Service } from "@/types/types";

type Props = {
  service: Service;
  onSelect: (id: string) => void;
};

export const ContactServiceRecommendationBanner = ({
  service,
  onSelect,
}: Props) => {
  return (
    <div className="p-4 rounded-xl bg-blue-600/10 border border-blue-600/30 mb-3">
      <p className="text-sm font-bold text-blue-400">💡 Lepsza opcja</p>

      <p className="text-xs text-white/70 mt-1">
        Ten pakiet obejmuje wybrane usługi i jest tańszy.
      </p>

      <button
        onClick={() => onSelect(service.id)}
        className="cursor-pointer mt-3 text-xs font-bold text-blue-400 hover:underline"
      >
        Wybierz pakiet „{service.title}”
      </button>
    </div>
  );
};
