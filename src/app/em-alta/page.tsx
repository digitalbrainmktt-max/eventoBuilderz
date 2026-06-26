"use client";

import { useState, useMemo } from "react";
import {
  TrendingUp,
  Flame,
  BookOpen,
  SkipForward,
  Bell,
  Send,
  Clock,
  Rss,
  ExternalLink,
  Check,
  Sparkles,
} from "lucide-react";
import {
  trendingItems,
  trendSources,
  dailyDigestTime,
  digestChannels,
  type TrendTag,
} from "@/data/mock";
import { cn } from "@/lib/utils";

const tagConfig: Record<TrendTag, { label: string; class: string; icon: typeof Flame }> = {
  "potencial de hook": { label: "Potencial de hook", class: "bg-terracotta/15 text-terracotta-light", icon: Flame },
  explicar: { label: "Explicar", class: "bg-blue-500/15 text-blue-400", icon: BookOpen },
  pular: { label: "Pular", class: "bg-muted text-muted-foreground", icon: SkipForward },
};

const sourceTypeIcons: Record<string, string> = {
  blog: "bg-purple-500/15 text-purple-400",
  rss: "bg-amber-500/15 text-amber-400",
  social: "bg-cyan-500/15 text-cyan-400",
  newsletter: "bg-emerald-500/15 text-emerald-400",
};

type FilterTag = TrendTag | "all";

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diff / 3_600_000);
  if (hours < 1) return "agora";
  if (hours < 24) return `${hours}h atrás`;
  const days = Math.floor(hours / 24);
  return `${days}d atrás`;
}

export default function EmAltaPage() {
  const [filterTag, setFilterTag] = useState<FilterTag>("all");
  const [digestSent, setDigestSent] = useState(false);

  const filtered = useMemo(() => {
    const list = filterTag === "all"
      ? trendingItems
      : trendingItems.filter((t) => t.tag === filterTag);
    return [...list].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }, [filterTag]);

  const topHookItems = useMemo(() => {
    return trendingItems
      .filter((t) => t.tag === "potencial de hook")
      .sort((a, b) => b.hookPotential - a.hookPotential)
      .slice(0, 5);
  }, []);

  const tagCounts = useMemo(() => {
    const counts: Record<string, number> = { all: trendingItems.length };
    for (const t of trendingItems) {
      counts[t.tag] = (counts[t.tag] || 0) + 1;
    }
    return counts;
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <TrendingUp className="h-6 w-6 text-terracotta-light" />
          <div>
            <h1 className="text-2xl font-bold">Em Alta</h1>
            <p className="text-sm text-muted-foreground">
              {trendingItems.length} itens de {trendSources.length} fontes · atualizado diariamente
            </p>
          </div>
        </div>
        <button
          onClick={() => setDigestSent(true)}
          className={cn(
            "flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors",
            digestSent
              ? "bg-success/15 text-success"
              : "bg-terracotta text-white hover:bg-terracotta-light"
          )}
        >
          {digestSent ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
          {digestSent ? "Digest enviado" : "Enviar digest agora"}
        </button>
      </div>

      {/* Digest config bar */}
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-card px-5 py-3 text-sm">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Bell className="h-3.5 w-3.5" />
          Digest automático às <span className="font-semibold text-foreground">{dailyDigestTime}</span>
        </div>
        <div className="h-4 w-px bg-border" />
        {digestChannels.map((ch) => (
          <span key={ch} className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
            {ch}
          </span>
        ))}
      </div>

      {/* Sources row */}
      <div className="rounded-xl border border-border bg-card p-4">
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Fontes ({trendSources.length})
        </p>
        <div className="flex flex-wrap gap-2">
          {trendSources.map((s) => (
            <span
              key={s.id}
              className={cn("flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", sourceTypeIcons[s.type])}
            >
              <Rss className="h-3 w-3" />
              {s.name}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Top 5 hook potential — sidebar */}
        <aside className="xl:order-2">
          <div className="sticky top-6 rounded-xl border border-terracotta/20 bg-card p-5">
            <div className="mb-4 flex items-center gap-2">
              <Flame className="h-5 w-5 text-terracotta-light" />
              <h2 className="text-base font-semibold">Top 5 — Potencial de Hook</h2>
            </div>
            <div className="space-y-3">
              {topHookItems.map((item, i) => (
                <div key={item.id} className="rounded-lg bg-muted/50 p-3">
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-terracotta/20 text-[10px] font-bold text-terracotta-light">
                      {i + 1}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-terracotta-light">
                      <Flame className="h-3 w-3" />
                      {item.hookPotential}/10
                    </span>
                    <span className="ml-auto text-[10px] text-muted-foreground">
                      {timeAgo(item.publishedAt)}
                    </span>
                  </div>
                  <p className="text-sm font-medium leading-snug">{item.title}</p>
                  {item.hookSuggestion && (
                    <div className="mt-2 flex items-start gap-1.5 rounded-md bg-terracotta/10 px-2 py-1.5">
                      <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-terracotta-light" />
                      <p className="text-xs leading-relaxed text-terracotta-light">
                        {item.hookSuggestion}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main feed */}
        <div className="space-y-4 xl:col-span-2 xl:order-1">
          {/* Tag filter */}
          <div className="flex flex-wrap gap-2">
            {(["all", "potencial de hook", "explicar", "pular"] as FilterTag[]).map((tag) => {
              const count = tagCounts[tag] || 0;
              return (
                <button
                  key={tag}
                  onClick={() => setFilterTag(tag)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                    filterTag === tag
                      ? "bg-terracotta text-white"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tag === "all" ? "Todos" : tagConfig[tag].label} ({count})
                </button>
              );
            })}
          </div>

          {/* Feed items */}
          {filtered.map((item) => {
            const tc = tagConfig[item.tag];
            const TagIcon = tc.icon;

            return (
              <article
                key={item.id}
                className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-terracotta/20"
              >
                {/* Top row: tag + source + time */}
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className={cn("flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium", tc.class)}>
                    <TagIcon className="h-3 w-3" />
                    {tc.label}
                  </span>
                  {item.tag === "potencial de hook" && (
                    <span className="flex items-center gap-1 text-xs font-semibold text-terracotta-light">
                      <Flame className="h-3 w-3" />
                      {item.hookPotential}/10
                    </span>
                  )}
                  <span className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {timeAgo(item.publishedAt)}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-semibold leading-snug">{item.title}</h3>

                {/* Summary */}
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>

                {/* Hook suggestion */}
                {item.hookSuggestion && (
                  <div className="mt-3 flex items-start gap-2 rounded-lg bg-terracotta/10 px-3 py-2.5">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-light" />
                    <div>
                      <p className="text-xs font-semibold text-terracotta-light">Hook sugerido</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-terracotta-light/90">
                        &ldquo;{item.hookSuggestion}&rdquo;
                      </p>
                    </div>
                  </div>
                )}

                {/* Footer */}
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", sourceTypeIcons[trendSources.find((s) => s.id === item.sourceId)?.type || "rss"])}>
                      {item.sourceName}
                    </span>
                  </div>
                  <button className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-terracotta-light">
                    <ExternalLink className="h-3 w-3" />
                    Ver original
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
