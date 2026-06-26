import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  change?: number;
  icon: LucideIcon;
}

export function StatCard({ label, value, change, icon: Icon }: StatCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <p className="mt-2 text-2xl font-bold text-foreground">{value}</p>
      {change !== undefined && (
        <p
          className={cn(
            "mt-1 text-xs font-medium",
            change >= 0 ? "text-success" : "text-danger"
          )}
        >
          {change >= 0 ? "+" : ""}
          {change}% vs semana passada
        </p>
      )}
    </div>
  );
}
