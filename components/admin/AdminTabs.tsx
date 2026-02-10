"use client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AdminTabsProps } from "@/types/types";

export const AdminTabs = <T extends string>({
  tabs,
  activeTab,
  setActiveTab,
}: AdminTabsProps<T>) => {
  return (
    <div className="flex gap-2 mb-8 border-b border-border pb-4 overflow-x-auto">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <Button
            key={tab.id}
            variant={isActive ? "default" : "ghost"}
            onClick={() => setActiveTab(tab.id)}
            className="cursor-pointer whitespace-nowrap"
          >
            <Icon className="w-4 h-4 mr-2" />
            {tab.label}
            {tab.count !== undefined && (
              <Badge variant="secondary" className="ml-2">
                {tab.count}
              </Badge>
            )}
          </Button>
        );
      })}
    </div>
  );
};
