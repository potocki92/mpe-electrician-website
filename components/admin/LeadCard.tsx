import { Badge } from "../ui/badge";

const statusColors: Record<string, string> = {
  new: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  contacted: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  completed: "bg-green-500/20 text-green-400 border-green-500/30",
};

export const StatusBadge = ({
  status,
  label,
}: {
  status: string;
  label?: string;
}) => {
  <Badge variant="outline" className={statusColors[status]}>
    {label}
  </Badge>;
};
