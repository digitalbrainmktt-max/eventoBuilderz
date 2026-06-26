"use client";

import { useState } from "react";
import { BarChart3, Eye, Bookmark, UserPlus, MessageCircle, Flame, ArrowUp, ArrowDown } from "lucide-react";
import { Sparkline } from "@/components/ui/sparkline";
import { analyticsMetrics, reelsData, analyticsMedian30d } from "@/data/mock";
import { cn } from "@/lib/utils";

type Period = "7d" | "30d" | "90d";

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

const metricIcons = {
  views: Eye,
  saves: Bookmark,
  follows: UserPlus,
  dms: MessageCircle,
};

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<Period>("7d");

  const metrics = Object.entries(analyticsMetrics) as [keyof typeof analyticsMetrics, typeof analyticsMetrics.views][];
  const heaters = reelsData
    .filter((r) => r.isHeater)
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BarChart3 className="h-6 w-6 text-terracotta-light" />
          <div>
            <h1 className="text-2xl font-bold">Analytics</h1>
            <p className="text-sm text-muted-foreground">
              Performance do Instagram — mediana 30d: {formatNumber(analyticsMedian30d)} views
            </p>
          </div>
        </div>

        {/* Period selector */}
        <div className="flex rounded-lg border border-border bg-muted/50 p-0.5">
          {(["7d", "30d", "90d"] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                period === p
                  ? "bg-terracotta text-white"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(([key, metric]) => {
          const Icon = metricIcons[key];
          const change = ((metric.current - metric.previous) / metric.previous) * 100;
          const isUp = change >= 0;
          const dataKey = `data${period}` as `data7d` | `data30d` | `data90d`;

          return (
            <div
              key={key}
              className="rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                </div>
                <div className={cn(
                  "flex items-center gap-0.5 text-xs font-medium",
                  isUp ? "text-success" : "text-danger"
                )}>
                  {isUp ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                  {Math.abs(change).toFixed(1)}%
                </div>
              </div>
              <p className="mt-2 text-2xl font-bold">{formatNumber(metric.current)}</p>
              <div className="mt-3">
                <Sparkline data={metric[dataKey]} width={200} height={36} />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                vs período anterior: {formatNumber(metric.previous)}
              </p>
            </div>
          );
        })}
      </div>

      {/* Top 5 Heaters */}
      <section className="rounded-xl border border-border bg-card">
        <div className="flex items-center gap-2 border-b border-border p-5">
          <Flame className="h-5 w-5 text-terracotta-light" />
          <h2 className="text-lg font-semibold">Top 5 Heaters</h2>
          <span className="ml-2 rounded-full bg-terracotta/15 px-2 py-0.5 text-xs text-terracotta-light">
            &gt;2x mediana
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3">#</th>
                <th className="px-5 py-3">Reel</th>
                <th className="px-5 py-3 text-right">Views</th>
                <th className="px-5 py-3 text-right">Saves</th>
                <th className="px-5 py-3 text-right">Shares</th>
                <th className="px-5 py-3 text-right">Comments</th>
                <th className="px-5 py-3">Por que estourou</th>
              </tr>
            </thead>
            <tbody>
              {heaters.map((reel, i) => (
                <tr
                  key={reel.id}
                  className="border-b border-border/50 transition-colors hover:bg-muted/30"
                >
                  <td className="px-5 py-4">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-terracotta/20 text-xs font-bold text-terracotta-light">
                      {i + 1}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div>
                      <p className="text-sm font-medium">{reel.title}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {new Date(reel.publishedAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })}
                      </p>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span className="text-sm font-semibold">{formatNumber(reel.views)}</span>
                    <p className="text-xs text-terracotta-light">
                      {(reel.views / analyticsMedian30d).toFixed(1)}x
                    </p>
                  </td>
                  <td className="px-5 py-4 text-right text-sm">{formatNumber(reel.saves)}</td>
                  <td className="px-5 py-4 text-right text-sm">{formatNumber(reel.shares)}</td>
                  <td className="px-5 py-4 text-right text-sm">{formatNumber(reel.comments)}</td>
                  <td className="px-5 py-4">
                    <p className="max-w-xs text-xs text-muted-foreground">
                      {reel.heaterNote}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* All Reels */}
      <section className="rounded-xl border border-border bg-card">
        <div className="flex items-center gap-2 border-b border-border p-5">
          <h2 className="text-lg font-semibold">Todos os Reels</h2>
          <span className="ml-2 text-xs text-muted-foreground">
            {reelsData.length} reels
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3">Reel</th>
                <th className="px-5 py-3 text-right">Views</th>
                <th className="px-5 py-3 text-right">Saves</th>
                <th className="px-5 py-3 text-right">Shares</th>
                <th className="px-5 py-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {reelsData.map((reel) => (
                <tr
                  key={reel.id}
                  className="border-b border-border/50 transition-colors hover:bg-muted/30"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      {reel.isHeater && <Flame className="h-3.5 w-3.5 text-terracotta-light" />}
                      <p className="text-sm">{reel.title}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right text-sm">{formatNumber(reel.views)}</td>
                  <td className="px-5 py-3 text-right text-sm">{formatNumber(reel.saves)}</td>
                  <td className="px-5 py-3 text-right text-sm">{formatNumber(reel.shares)}</td>
                  <td className="px-5 py-3 text-center">
                    {reel.isHeater ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-terracotta/15 px-2 py-0.5 text-xs font-medium text-terracotta-light">
                        <Flame className="h-3 w-3" />
                        Heater
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground">normal</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
