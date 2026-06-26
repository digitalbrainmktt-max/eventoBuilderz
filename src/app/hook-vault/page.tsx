"use client";

import { useState, useMemo } from "react";
import { Bookmark, Search, Sparkles, ExternalLink } from "lucide-react";
import { hookVaultEntries, type HookType, type HookNiche } from "@/data/mock";
import { cn } from "@/lib/utils";

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

const hookTypes: HookType[] = [
  "curiosidade",
  "prova social",
  "urgência",
  "contrário",
  "lista",
  "polêmica",
  "identificação",
];

const niches: HookNiche[] = [
  "IA",
  "marketing",
  "produtividade",
  "finanças",
  "criação de conteúdo",
  "mindset",
];

const viewRanges = [
  { label: "Todas", min: 0, max: Infinity },
  { label: "1M+", min: 1_000_000, max: Infinity },
  { label: "500K–1M", min: 500_000, max: 1_000_000 },
  { label: "100K–500K", min: 100_000, max: 500_000 },
  { label: "<100K", min: 0, max: 100_000 },
];

const typeColors: Record<HookType, string> = {
  curiosidade: "bg-blue-500/15 text-blue-400",
  "prova social": "bg-emerald-500/15 text-emerald-400",
  urgência: "bg-red-500/15 text-red-400",
  contrário: "bg-purple-500/15 text-purple-400",
  lista: "bg-amber-500/15 text-amber-400",
  polêmica: "bg-rose-500/15 text-rose-400",
  identificação: "bg-cyan-500/15 text-cyan-400",
};

export default function HookVaultPage() {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState<HookType | "all">("all");
  const [selectedNiche, setSelectedNiche] = useState<HookNiche | "all">("all");
  const [selectedViewRange, setSelectedViewRange] = useState(0);

  const filtered = useMemo(() => {
    const range = viewRanges[selectedViewRange];
    return hookVaultEntries.filter((h) => {
      if (search && !h.hook.toLowerCase().includes(search.toLowerCase()) && !h.creator.toLowerCase().includes(search.toLowerCase())) return false;
      if (selectedType !== "all" && h.type !== selectedType) return false;
      if (selectedNiche !== "all" && h.niche !== selectedNiche) return false;
      if (h.views < range.min || h.views >= range.max) return false;
      return true;
    });
  }, [search, selectedType, selectedNiche, selectedViewRange]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Bookmark className="h-6 w-6 text-terracotta-light" />
          <div>
            <h1 className="text-2xl font-bold">Hook Vault</h1>
            <p className="text-sm text-muted-foreground">
              {hookVaultEntries.length} hooks salvos · {filtered.length} visíveis
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-4 rounded-xl border border-border bg-card p-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar hook ou criador..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-muted/50 py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
          />
        </div>

        <div className="flex flex-wrap gap-6">
          {/* Type filter */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Tipo de hook
            </p>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedType("all")}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  selectedType === "all"
                    ? "bg-terracotta text-white"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                )}
              >
                Todos
              </button>
              {hookTypes.map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedType(t)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors",
                    selectedType === t
                      ? "bg-terracotta text-white"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Niche filter */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Nicho
            </p>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedNiche("all")}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  selectedNiche === "all"
                    ? "bg-terracotta text-white"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                )}
              >
                Todos
              </button>
              {niches.map((n) => (
                <button
                  key={n}
                  onClick={() => setSelectedNiche(n)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                    selectedNiche === n
                      ? "bg-terracotta text-white"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Views filter */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Views
            </p>
            <div className="flex flex-wrap gap-1.5">
              {viewRanges.map((r, i) => (
                <button
                  key={r.label}
                  onClick={() => setSelectedViewRange(i)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                    selectedViewRange === i
                      ? "bg-terracotta text-white"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hook list */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="rounded-xl border border-border bg-card p-12 text-center">
            <p className="text-muted-foreground">Nenhum hook encontrado com esses filtros.</p>
          </div>
        )}
        {filtered.map((hook) => (
          <div
            key={hook.id}
            className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-terracotta/30"
          >
            <div className="flex items-start gap-4">
              <div className="flex-1 min-w-0 space-y-2">
                {/* Hook text */}
                <p className="text-base font-semibold leading-relaxed">
                  &ldquo;{hook.hook}&rdquo;
                </p>

                {/* Template */}
                <p className="text-sm text-muted-foreground">
                  <span className="font-mono text-xs text-terracotta-light/70">Template:</span>{" "}
                  {hook.template}
                </p>

                {/* Meta row */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {hook.creator}
                  </span>
                  <span>{hook.creatorHandle}</span>
                  <span>·</span>
                  <span>{formatNumber(hook.views)} views</span>
                  <span>{formatNumber(hook.saves)} saves</span>
                  <span>·</span>
                  <span className="capitalize">{hook.platform}</span>
                  <span>·</span>
                  <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium capitalize", typeColors[hook.type])}>
                    {hook.type}
                  </span>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs">
                    {hook.niche}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2">
                <button className="flex items-center gap-1.5 rounded-lg bg-terracotta px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-terracotta-light">
                  <Sparkles className="h-3.5 w-3.5" />
                  Usar este
                </button>
                <button className="flex items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-terracotta/30 hover:text-foreground">
                  <ExternalLink className="h-3.5 w-3.5" />
                  Original
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
