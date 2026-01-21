"use client";
import { Users, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface AdminTabsProps {
  activeTab: "leads" | "services";
  setActiveTab: (tab: "leads" | "services") => void;
  count: number;
}

export function AdminTabs({ activeTab, setActiveTab, count }: AdminTabsProps) {
  return (
    <div className="flex gap-2 mb-8 border-b border-border pb-4">
      <Button
        variant={activeTab === "leads" ? "default" : "ghost"}
        onClick={() => setActiveTab("leads")}
        className={
          activeTab === "leads"
            ? "bg-primary text-primary-foreground cursor-pointer"
            : "cursor-pointer"
        }
      >
        <Users className="w-4 h-4 mr-2" />
        Zgłoszenia
        <Badge variant="secondary" className="ml-2">
          {count}
        </Badge>
      </Button>
      <Button
        variant={activeTab === "services" ? "default" : "ghost"}
        onClick={() => setActiveTab("services")}
        className={
          activeTab === "services"
            ? "bg-primary text-primary-foreground cursor-pointer"
            : "cursor-pointer"
        }
      >
        <Settings className="w-4 h-4 mr-2" />
        Usługi
      </Button>
    </div>
  );
}
