"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState, Suspense, type ReactNode } from "react";
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  CalendarDays,
  Ellipsis,
  PanelLeft,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/brand/ui";

const tabs = [
  ["Pulpit", "/admin", LayoutDashboard],
  ["Klienci", "/admin?view=clients", Users],
  ["Projekty", "/admin?view=projects", FolderKanban],
  ["Kalendarz", "/admin/kalendarz", CalendarDays],
  ["Więcej", "/admin?view=more", Ellipsis],
] as const;

function Navigation({ small, toggle }: { small: boolean; toggle: () => void }) {
  const path = usePathname();
  const params = useSearchParams();
  const view = params.get("view");
  const active =
    path === "/admin/kalendarz"
      ? 3
      : path !== "/admin"
        ? 4
        : params.has("lead") || view === "clients" || view === "leads"
          ? 1
          : view === "projects"
            ? 2
            : view
              ? 4
              : 0;
  return (
    <nav
      aria-label="Menu MPE"
      className={
        "fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t bg-background/95 p-1 pb-[max(4px,env(safe-area-inset-bottom))] backdrop-blur-lg lg:inset-y-0 lg:right-auto lg:flex lg:flex-col lg:gap-2 lg:border-r lg:border-t-0 lg:p-3 " +
        (small ? "lg:w-20" : "lg:w-56")
      }
    >
      <div className="mb-5 hidden h-12 items-center justify-between lg:flex">
        {!small && (
          <Link href="/admin" className="flex items-center gap-2 font-semibold">
            <BrandLogo className="size-9 [&_img]:size-9" />
            MPE
          </Link>
        )}
        <button
          onClick={toggle}
          aria-label={small ? "Rozwiń menu" : "Zwiń menu"}
          className="grid size-11 place-items-center rounded-xl hover:bg-muted"
        >
          <PanelLeft size={18} />
        </button>
      </div>
      {tabs.map(([name, href, Icon], i) => (
        <Link
          key={name}
          href={href}
          title={name}
          aria-current={i === active ? "page" : undefined}
          className={
            "flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-medium lg:min-h-12 lg:flex-row lg:gap-3 lg:text-sm " +
            (small ? "" : "lg:justify-start lg:px-4 ") +
            (i === active
              ? "bg-primary/10 text-primary"
              : "text-muted-foreground hover:bg-muted hover:text-foreground")
          }
        >
          <Icon size={20} />
          <span className={small ? "lg:sr-only" : ""}>{name}</span>
        </Link>
      ))}
    </nav>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [small, setSmall] = useState(false);
  if (
    path === "/admin/plan" ||
    path === "/admin/login" ||
    path === "/admin/recovery"
  )
    return <>{children}</>;
  return (
    <div
      className={
        "bg-background pb-[calc(72px+env(safe-area-inset-bottom))] lg:pb-0 " +
        (small ? "lg:pl-20" : "lg:pl-56")
      }
    >
      <Suspense fallback={null}>
        <Navigation small={small} toggle={() => setSmall(!small)} />
      </Suspense>
      {children}
    </div>
  );
}
