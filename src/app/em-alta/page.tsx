import { TrendingUp } from "lucide-react";

export default function EmAltaPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <TrendingUp className="h-6 w-6 text-terracotta-light" />
        <h1 className="text-2xl font-bold">Em Alta</h1>
      </div>
      <p className="text-muted-foreground">Em breve — notícias de IA de 12 fontes, marcadas por potencial de hook.</p>
    </div>
  );
}
