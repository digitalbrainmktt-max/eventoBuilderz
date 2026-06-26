import { Users } from "lucide-react";

export default function ConcorrentesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Users className="h-6 w-6 text-terracotta-light" />
        <h1 className="text-2xl font-bold">Concorrentes</h1>
      </div>
      <p className="text-muted-foreground">Em breve — top reels dos criadores que você segue, raspados toda semana.</p>
    </div>
  );
}
