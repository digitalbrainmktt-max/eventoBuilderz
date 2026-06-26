"use client";

import { useState, useMemo } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  X,
  Clock,
  Plug,
  CalendarClock,
  Check,
  AlertTriangle,
} from "lucide-react";
import { scheduledPosts, platformConfigs, type ScheduledPost, type ScheduleStatus } from "@/data/mock";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const MONTH_NAMES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

const statusConfig: Record<ScheduleStatus, { label: string; dot: string; icon: typeof Check }> = {
  scheduled: { label: "Agendado", dot: "bg-blue-400", icon: CalendarClock },
  draft: { label: "Rascunho", dot: "bg-yellow-400", icon: Clock },
  published: { label: "Publicado", dot: "bg-emerald-400", icon: Check },
  failed: { label: "Falhou", dot: "bg-red-400", icon: AlertTriangle },
};

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfWeek(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

export default function CalendarioPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedPost, setSelectedPost] = useState<ScheduledPost | null>(null);

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfWeek(year, month);

  const postsByDay = useMemo(() => {
    const map = new Map<number, ScheduledPost[]>();
    for (const post of scheduledPosts) {
      const d = new Date(post.scheduledFor);
      if (d.getFullYear() === year && d.getMonth() === month) {
        const day = d.getDate();
        if (!map.has(day)) map.set(day, []);
        map.get(day)!.push(post);
      }
    }
    for (const posts of map.values()) {
      posts.sort((a, b) => new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime());
    }
    return map;
  }, [year, month]);

  const monthPosts = useMemo(() => {
    return scheduledPosts.filter((p) => {
      const d = new Date(p.scheduledFor);
      return d.getFullYear() === year && d.getMonth() === month;
    });
  }, [year, month]);

  const platformCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of monthPosts) {
      for (const plat of p.platforms) {
        counts.set(plat, (counts.get(plat) || 0) + 1);
      }
    }
    return counts;
  }, [monthPosts]);

  function prevMonth() {
    if (month === 0) { setYear(year - 1); setMonth(11); }
    else setMonth(month - 1);
  }

  function nextMonth() {
    if (month === 11) { setYear(year + 1); setMonth(0); }
    else setMonth(month + 1);
  }

  const calendarCells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) calendarCells.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarCells.push(d);
  while (calendarCells.length % 7 !== 0) calendarCells.push(null);

  const isToday = (day: number) =>
    day === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  return (
    <div className="flex gap-6">
      {/* Main calendar area */}
      <div className={cn("flex-1 space-y-6 transition-all", selectedPost && "lg:mr-[380px]")}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CalendarDays className="h-6 w-6 text-terracotta-light" />
            <div>
              <h1 className="text-2xl font-bold">Calendário</h1>
              <p className="text-sm text-muted-foreground">
                Visão mensal do conteúdo agendado
              </p>
            </div>
          </div>
        </div>

        {/* Summary bar */}
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-card px-5 py-3">
          <div className="text-sm">
            <span className="font-semibold text-foreground">{monthPosts.length}</span>
            <span className="ml-1 text-muted-foreground">posts em {MONTH_NAMES[month]}</span>
          </div>
          <div className="h-4 w-px bg-border" />
          {Array.from(platformCounts.entries()).map(([plat, count]) => {
            const pc = platformConfigs.find((c) => c.id === plat);
            if (!pc) return null;
            return (
              <span key={plat} className={cn("rounded-full px-2 py-0.5 text-xs font-medium", pc.color)}>
                {pc.label.split(" ")[0]} · {count}
              </span>
            );
          })}
        </div>

        {/* Month nav */}
        <div className="flex items-center justify-between">
          <button
            onClick={prevMonth}
            className="rounded-lg border border-border p-2 transition-colors hover:bg-muted"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <h2 className="text-lg font-semibold">
            {MONTH_NAMES[month]} {year}
          </h2>
          <button
            onClick={nextMonth}
            className="rounded-lg border border-border p-2 transition-colors hover:bg-muted"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Calendar grid */}
        <div className="rounded-xl border border-border bg-card">
          {/* Weekday header */}
          <div className="grid grid-cols-7 border-b border-border">
            {WEEKDAYS.map((d) => (
              <div key={d} className="px-2 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {d}
              </div>
            ))}
          </div>

          {/* Day cells */}
          <div className="grid grid-cols-7">
            {calendarCells.map((day, i) => {
              const dayPosts = day ? postsByDay.get(day) || [] : [];
              return (
                <div
                  key={i}
                  className={cn(
                    "min-h-[110px] border-b border-r border-border/50 p-1.5",
                    i % 7 === 6 && "border-r-0",
                    i >= calendarCells.length - 7 && "border-b-0",
                    !day && "bg-muted/20"
                  )}
                >
                  {day && (
                    <>
                      <span
                        className={cn(
                          "mb-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium",
                          isToday(day)
                            ? "bg-terracotta text-white"
                            : "text-muted-foreground"
                        )}
                      >
                        {day}
                      </span>
                      <div className="space-y-0.5">
                        {dayPosts.map((post) => {
                          const sc = statusConfig[post.status];
                          return (
                            <button
                              key={post.id}
                              onClick={() => setSelectedPost(post)}
                              className={cn(
                                "flex w-full items-center gap-1 rounded px-1.5 py-1 text-left transition-colors hover:bg-muted/60",
                                selectedPost?.id === post.id && "bg-terracotta/15"
                              )}
                            >
                              <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", sc.dot)} />
                              <span className="flex-1 truncate text-[11px] font-medium leading-tight">
                                {post.hook.length > 28 ? post.hook.slice(0, 28) + "…" : post.hook}
                              </span>
                              <span className="shrink-0 text-[10px] text-muted-foreground">
                                {formatTime(post.scheduledFor)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          {Object.entries(statusConfig).map(([key, val]) => (
            <div key={key} className="flex items-center gap-1.5">
              <span className={cn("h-2 w-2 rounded-full", val.dot)} />
              {val.label}
            </div>
          ))}
        </div>
      </div>

      {/* Side panel */}
      {selectedPost && (
        <aside className="fixed right-0 top-0 z-30 h-screen w-[380px] overflow-y-auto border-l border-border bg-sidebar">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-sidebar px-5 py-4">
            <h3 className="text-sm font-semibold">Detalhes do post</h3>
            <button
              onClick={() => setSelectedPost(null)}
              className="rounded-lg p-1.5 transition-colors hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-5 p-5">
            {/* Status + date */}
            <div className="flex items-center justify-between">
              <span className={cn(
                "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
                statusConfig[selectedPost.status].dot.replace("bg-", "bg-").replace("-400", "-500/15"),
                `text-${statusConfig[selectedPost.status].dot.replace("bg-", "")}`
              )}>
                {(() => {
                  const sc = statusConfig[selectedPost.status];
                  const Icon = sc.icon;
                  return <Icon className="h-3 w-3" />;
                })()}
                {statusConfig[selectedPost.status].label}
              </span>
              <span className="text-xs text-muted-foreground">
                {new Date(selectedPost.scheduledFor).toLocaleDateString("pt-BR", {
                  day: "2-digit", month: "long", year: "numeric",
                })}
              </span>
            </div>

            {/* Time */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              {formatTime(selectedPost.scheduledFor)}
            </div>

            {/* Hook */}
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                Hook
              </p>
              <p className="text-sm font-semibold leading-relaxed">{selectedPost.hook}</p>
            </div>

            {/* Angle */}
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                Ângulo / Roteiro
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">{selectedPost.angle}</p>
            </div>

            {/* CTA */}
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                CTA
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">{selectedPost.cta}</p>
            </div>

            {/* Caption */}
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                Legenda completa
              </p>
              <pre className="whitespace-pre-wrap rounded-lg bg-muted/50 p-3 text-sm leading-relaxed text-muted-foreground">
                {selectedPost.caption}
              </pre>
            </div>

            {/* Platforms */}
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                Plataformas
              </p>
              <div className="space-y-2">
                {selectedPost.platforms.map((pid) => {
                  const pc = platformConfigs.find((c) => c.id === pid);
                  if (!pc) return null;
                  return (
                    <div key={pid} className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
                      <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", pc.color)}>
                        {pc.label}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Plug className="h-3 w-3" />
                        {pc.via}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
