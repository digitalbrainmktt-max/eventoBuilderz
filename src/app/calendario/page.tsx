import { CalendarDays } from "lucide-react";

export default function CalendarioPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <CalendarDays className="h-6 w-6 text-terracotta-light" />
        <h1 className="text-2xl font-bold">Calendário</h1>
      </div>
      <p className="text-muted-foreground">Em breve — calendário auto-preenchido por /script com hooks e ângulos.</p>
    </div>
  );
}
