import { Send } from "lucide-react";

export default function AgendadorPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Send className="h-6 w-6 text-terracotta-light" />
        <h1 className="text-2xl font-bold">Agendador</h1>
      </div>
      <p className="text-muted-foreground">Em breve — agendamento multi-plataforma em 1 clique com legenda auto-gerada.</p>
    </div>
  );
}
