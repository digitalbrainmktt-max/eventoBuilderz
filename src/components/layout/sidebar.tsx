"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { profileData } from "@/data/mock";
import {
  LayoutDashboard,
  Bookmark,
  BarChart3,
  Users,
  Send,
  CalendarDays,
  TrendingUp,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/hook-vault", label: "Hook Vault", icon: Bookmark },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/concorrentes", label: "Concorrentes", icon: Users },
  { href: "/agendador", label: "Agendador", icon: Send },
  { href: "/calendario", label: "Calendário", icon: CalendarDays },
  { href: "/em-alta", label: "Em Alta", icon: TrendingUp },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-border bg-sidebar">
      <div className="flex items-center gap-3 border-b border-border px-5 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta text-sm font-bold text-white">
          DB
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">
            {profileData.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {profileData.handle}
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-terracotta/15 text-terracotta-light"
                  : "text-sidebar-foreground hover:bg-sidebar-muted hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border px-5 py-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{profileData.followers.toLocaleString("pt-BR")} seguidores</span>
          <span className="rounded-full bg-terracotta/20 px-2 py-0.5 text-terracotta-light">
            Pro
          </span>
        </div>
      </div>
    </aside>
  );
}
