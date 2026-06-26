"use client";

import { useState, useMemo, Fragment } from "react";
import {
  Users,
  Clock,
  CalendarClock,
  ChevronDown,
  ChevronUp,
  Bookmark,
  Check,
  Eye,
  Heart,
  MessageCircle,
  Share2,
} from "lucide-react";
import {
  trackedCreators,
  scrapedReels,
  lastScrapeAt,
  nextScrapeAt,
} from "@/data/mock";
import { cn } from "@/lib/utils";

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
  });
}

export default function ConcorrentesPage() {
  const [selectedCreator, setSelectedCreator] = useState<string>("all");
  const [expandedReel, setExpandedReel] = useState<string | null>(null);
  const [savedReels, setSavedReels] = useState<Set<string>>(() => {
    return new Set(scrapedReels.filter((r) => r.savedToVault).map((r) => r.id));
  });

  const filtered = useMemo(() => {
    const list =
      selectedCreator === "all"
        ? scrapedReels
        : scrapedReels.filter((r) => r.creatorHandle === selectedCreator);
    return [...list].sort((a, b) => b.views - a.views);
  }, [selectedCreator]);

  const creatorsWithCount = useMemo(() => {
    return trackedCreators.map((c) => ({
      ...c,
      reelCount: scrapedReels.filter((r) => r.creatorHandle === c.handle).length,
    }));
  }, []);

  function handleSaveToVault(reelId: string) {
    setSavedReels((prev) => {
      const next = new Set(prev);
      if (next.has(reelId)) {
        next.delete(reelId);
      } else {
        next.add(reelId);
      }
      return next;
    });
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Users className="h-6 w-6 text-terracotta-light" />
          <div>
            <h1 className="text-2xl font-bold">Concorrentes</h1>
            <p className="text-sm text-muted-foreground">
              Top reels raspados de {trackedCreators.length} criadores · {scrapedReels.length} reels
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            Último scrape: {formatDateTime(lastScrapeAt)}
          </div>
          <div className="flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5" />
            Próximo: {formatDateTime(nextScrapeAt)}
          </div>
        </div>
      </div>

      {/* Tracked creators cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {creatorsWithCount.map((c) => (
          <button
            key={c.handle}
            onClick={() =>
              setSelectedCreator(selectedCreator === c.handle ? "all" : c.handle)
            }
            className={cn(
              "rounded-xl border p-4 text-left transition-colors",
              selectedCreator === c.handle
                ? "border-terracotta bg-terracotta/10"
                : "border-border bg-card hover:border-terracotta/30"
            )}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-xs font-bold text-foreground">
                {c.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.handle}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
              <span>{formatNumber(c.followers)} seguidores</span>
              <span>{c.reelCount} reels</span>
            </div>
            <p className="mt-1 text-xs text-terracotta-light/70">{c.niche}</p>
          </button>
        ))}
      </div>

      {/* Filter indicator */}
      {selectedCreator !== "all" && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Filtrando por:</span>
          <span className="rounded-full bg-terracotta/15 px-3 py-1 text-sm font-medium text-terracotta-light">
            {selectedCreator}
          </span>
          <button
            onClick={() => setSelectedCreator("all")}
            className="text-xs text-muted-foreground underline hover:text-foreground"
          >
            limpar
          </button>
        </div>
      )}

      {/* Reels table */}
      <div className="rounded-xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3">#</th>
                <th className="px-5 py-3">Criador</th>
                <th className="px-5 py-3">Reel</th>
                <th className="px-5 py-3 text-right">Views</th>
                <th className="px-5 py-3 text-right">Likes</th>
                <th className="px-5 py-3 text-right">Comments</th>
                <th className="px-5 py-3 text-right">Shares</th>
                <th className="px-5 py-3 text-center">Data</th>
                <th className="px-5 py-3 text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((reel, i) => {
                const creator = trackedCreators.find(
                  (c) => c.handle === reel.creatorHandle
                );
                const isExpanded = expandedReel === reel.id;
                const isSaved = savedReels.has(reel.id);

                return (
                  <Fragment key={reel.id}>
                    <tr
                      className={cn(
                        "border-b border-border/50 transition-colors hover:bg-muted/30",
                        isExpanded && "bg-muted/20"
                      )}
                    >
                      <td className="px-5 py-4">
                        <span className="text-sm font-medium text-muted-foreground">
                          {i + 1}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div>
                          <p className="text-sm font-medium">{creator?.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {reel.creatorHandle} · {formatNumber(creator?.followers ?? 0)}
                          </p>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <button
                          onClick={() =>
                            setExpandedReel(isExpanded ? null : reel.id)
                          }
                          className="group/title flex items-center gap-2 text-left"
                        >
                          <p className="text-sm font-medium group-hover/title:text-terracotta-light">
                            {reel.title}
                          </p>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                          )}
                        </button>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Eye className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm font-semibold">
                            {formatNumber(reel.views)}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Heart className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{formatNumber(reel.likes)}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <MessageCircle className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{formatNumber(reel.comments)}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Share2 className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{formatNumber(reel.shares)}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-center text-xs text-muted-foreground">
                        {formatDate(reel.publishedAt)}
                      </td>
                      <td className="px-5 py-4 text-center">
                        <button
                          onClick={() => handleSaveToVault(reel.id)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                            isSaved
                              ? "bg-success/15 text-success"
                              : "bg-terracotta px-3 py-1.5 text-white hover:bg-terracotta-light"
                          )}
                        >
                          {isSaved ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              Salvo
                            </>
                          ) : (
                            <>
                              <Bookmark className="h-3.5 w-3.5" />
                              Salvar no Vault
                            </>
                          )}
                        </button>
                      </td>
                    </tr>

                    {/* Expanded details */}
                    {isExpanded && (
                      <tr className="border-b border-border/50 bg-muted/10">
                        <td colSpan={9} className="px-5 py-5">
                          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                            <div className="rounded-lg bg-muted/50 p-4">
                              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                                Hook extraído
                              </p>
                              <p className="text-sm font-medium leading-relaxed">
                                &ldquo;{reel.hook}&rdquo;
                              </p>
                            </div>
                            <div className="rounded-lg bg-muted/50 p-4">
                              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                                Texto na tela
                              </p>
                              <p className="text-sm leading-relaxed text-muted-foreground">
                                {reel.onScreenText}
                              </p>
                            </div>
                            <div className="rounded-lg bg-muted/50 p-4">
                              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                                Transcrição do áudio
                              </p>
                              <p className="text-sm leading-relaxed text-muted-foreground">
                                {reel.transcript}
                              </p>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
