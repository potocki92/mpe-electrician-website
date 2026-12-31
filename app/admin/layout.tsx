import { AdminShell } from "@/components/admin/AdminTabs";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "MPE Admin",
  manifest: "/mpe.webmanifest",
  appleWebApp: { capable: true, title: "MPE Admin" },
  icons: { apple: "/mpe-icon/192" },
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
