"use client";

import React from "react";

import { SelectBadge } from "@/components/atoms/select/SelectBadge";
import { Banner } from "@/components/atoms/select/SelectBanner";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { SelectLabel } from "../../atoms/select/SelectLabel";

import { SelectContext } from "./context";
import { SelectItem } from "./SelectItem";
import { SelectList } from "./SelectList";
import { SelectTrigger } from "./SelectTrigger";


export const Select = ({
  children,
  value,
  onChange,
}: {
  children: React.ReactNode;
  value: string[];
  onChange: (id: string) => void;
}) => {
  return (
    <SelectContext.Provider value={{ selectedIds: value, onToggle: onChange }}>
      <div className="space-y-2 w-full">{children}</div>
    </SelectContext.Provider>
  );
};

const Content = ({ children }: { children: React.ReactNode }) => (
  <PopoverContent
    className="w-[calc(100vw-2rem)] sm:w-[--radix-popover-trigger-width] max-w-2xl bg-[#0F0F0F] border-white/10 p-1 shadow-2xl backdrop-blur-2xl rounded-xl z-50"
    align="center"
    sideOffset={8}
  >
    {children}
  </PopoverContent>
);

Select.Root = Popover;
Select.Anchor = PopoverTrigger;
Select.Trigger = SelectTrigger;
Select.Content = Content;
Select.Item = SelectItem;
Select.List = SelectList;
Select.Label = SelectLabel;
Select.Badge = SelectBadge;
Select.Banner = Banner;
