"use client";

import { useState } from "react";
import {
  Send,
  Plus,
  CalendarClock,
  Check,
  Clock,
  AlertTriangle,
  X,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Plug,
} from "lucide-react";
import {
  scheduledPosts,
  platformConfigs,
  type Platform,
  type ScheduleStatus,
  type ScheduledPost,
} from "@/data/mock";
import { cn } from "@/lib/utils";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
  });
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

const statusConfig: Record<ScheduleStatus, { label: string; class: string; icon: typeof Check }> = {
  scheduled: { label: "Agendado", class: "bg-blue-500/15 text-blue-400", icon: CalendarClock },
  draft: { label: "Rascunho", class: "bg-warning/15 text-warning", icon: Clock },
  published: { label: "Publicado", class: "bg-success/15 text-success", icon: Check },
  failed: { label: "Falhou", class: "bg-danger/15 text-danger", icon: AlertTriangle },
};

function generateCaption(hook: string, angle: string, cta: string): string {
  return `${hook}\n\n${angle}\n\n${cta}\n\n#contentcreator #ia #marketing #reels`;
}

export default function AgendadorPage() {
  const [posts, setPosts] = useState<ScheduledPost[]>(scheduledPosts);
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const [showNewForm, setShowNewForm] = useState(false);

  const [newHook, setNewHook] = useState("");
  const [newAngle, setNewAngle] = useState("");
  const [newCta, setNewCta] = useState("");
  const [newPlatforms, setNewPlatforms] = useState<Set<Platform>>(new Set());
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("10:00");

  const generatedCaption =
    newHook || newAngle || newCta
      ? generateCaption(newHook || "...", newAngle || "...", newCta || "...")
      : "";

  function togglePlatform(p: Platform) {
    setNewPlatforms((prev) => {
      const next = new Set(prev);
      if (next.has(p)) next.delete(p);
      else next.add(p);
      return next;
    });
  }

  function handleSchedule() {
    if (!newHook || !newDate || newPlatforms.size === 0) return;
    const post: ScheduledPost = {
      id: `sp-new-${Date.now()}`,
      hook: newHook,
      angle: newAngle,
      cta: newCta,
      caption: generateCaption(newHook, newAngle, newCta),
      platforms: Array.from(newPlatforms),
      scheduledFor: `${newDate}T${newTime}:00`,
      status: "scheduled",
      createdAt: new Date().toISOString(),
    };
    setPosts((prev) => [post, ...prev]);
    setNewHook("");
    setNewAngle("");
    setNewCta("");
    setNewPlatforms(new Set());
    setNewDate("");
    setNewTime("10:00");
    setShowNewForm(false);
  }

  const scheduled = posts.filter((p) => p.status === "scheduled");
  const drafts = posts.filter((p) => p.status === "draft");
  const history = posts.filter((p) => p.status === "published" || p.status === "failed");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Send className="h-6 w-6 text-terracotta-light" />
          <div>
            <h1 className="text-2xl font-bold">Agendador</h1>
            <p className="text-sm text-muted-foreground">
              {scheduled.length} agendados · {drafts.length} rascunhos · {history.length} no histórico
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowNewForm(!showNewForm)}
          className={cn(
            "flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors",
            showNewForm
              ? "bg-muted text-foreground"
              : "bg-terracotta text-white hover:bg-terracotta-light"
          )}
        >
          {showNewForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showNewForm ? "Cancelar" : "Novo agendamento"}
        </button>
      </div>

      {/* New post form */}
      {showNewForm && (
        <div className="rounded-xl border border-terracotta/30 bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Novo agendamento</h2>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left: inputs */}
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Hook
                </label>
                <input
                  type="text"
                  value={newHook}
                  onChange={(e) => setNewHook(e.target.value)}
                  placeholder="Ex: A IA que vai te substituir se você não fizer isso"
                  className="w-full rounded-lg border border-border bg-muted/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Ângulo
                </label>
                <textarea
                  value={newAngle}
                  onChange={(e) => setNewAngle(e.target.value)}
                  placeholder="Ex: Mostrar 3 skills que a IA não consegue replicar"
                  rows={2}
                  className="w-full rounded-lg border border-border bg-muted/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  CTA
                </label>
                <input
                  type="text"
                  value={newCta}
                  onChange={(e) => setNewCta(e.target.value)}
                  placeholder="Ex: Salva esse reel e manda pra alguém que precisa"
                  className="w-full rounded-lg border border-border bg-muted/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
                />
              </div>

              {/* Platforms */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Plataformas
                </label>
                <div className="flex flex-wrap gap-2">
                  {platformConfigs.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => togglePlatform(p.id)}
                      className={cn(
                        "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                        newPlatforms.has(p.id)
                          ? "border-terracotta bg-terracotta/15 text-terracotta-light"
                          : "border-border bg-muted/50 text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {newPlatforms.has(p.id) && <Check className="h-3.5 w-3.5" />}
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date/time */}
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Data
                  </label>
                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full rounded-lg border border-border bg-muted/50 px-4 py-2.5 text-sm text-foreground focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
                  />
                </div>
                <div className="w-32">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Hora
                  </label>
                  <input
                    type="time"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full rounded-lg border border-border bg-muted/50 px-4 py-2.5 text-sm text-foreground focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
                  />
                </div>
              </div>

              <button
                onClick={handleSchedule}
                disabled={!newHook || !newDate || newPlatforms.size === 0}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-terracotta px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-light disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
                Agendar em {newPlatforms.size || 0} plataforma{newPlatforms.size !== 1 ? "s" : ""}
              </button>
            </div>

            {/* Right: preview */}
            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-muted/30 p-4">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                  <Sparkles className="h-3.5 w-3.5" />
                  Legenda auto-gerada
                </div>
                <pre className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                  {generatedCaption || "Preencha o hook, ângulo e CTA para gerar a legenda..."}
                </pre>
              </div>

              {newPlatforms.size > 0 && (
                <div className="rounded-lg border border-border bg-muted/30 p-4">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <Plug className="h-3.5 w-3.5" />
                    Integração de publicação
                  </div>
                  <div className="space-y-2">
                    {platformConfigs
                      .filter((p) => newPlatforms.has(p.id))
                      .map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center justify-between rounded-md bg-muted/50 px-3 py-2"
                        >
                          <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", p.color)}>
                            {p.label}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            via {p.via}
                          </span>
                        </div>
                      ))}
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground/70">
                    Ponto de integração: conecte um MCP de publicação para postar automaticamente.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Scheduled posts */}
      {scheduled.length > 0 && (
        <PostSection
          title="Agendados"
          posts={scheduled}
          expandedPost={expandedPost}
          onToggle={setExpandedPost}
        />
      )}

      {/* Drafts */}
      {drafts.length > 0 && (
        <PostSection
          title="Rascunhos"
          posts={drafts}
          expandedPost={expandedPost}
          onToggle={setExpandedPost}
        />
      )}

      {/* History */}
      {history.length > 0 && (
        <PostSection
          title="Histórico"
          posts={history}
          expandedPost={expandedPost}
          onToggle={setExpandedPost}
        />
      )}
    </div>
  );
}

function PostSection({
  title,
  posts,
  expandedPost,
  onToggle,
}: {
  title: string;
  posts: ScheduledPost[];
  expandedPost: string | null;
  onToggle: (id: string | null) => void;
}) {
  return (
    <section className="rounded-xl border border-border bg-card">
      <div className="border-b border-border px-5 py-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
          <span className="ml-2 text-foreground">{posts.length}</span>
        </h2>
      </div>
      <div className="divide-y divide-border/50">
        {posts.map((post) => {
          const isExpanded = expandedPost === post.id;
          const status = statusConfig[post.status];
          const StatusIcon = status.icon;

          return (
            <div key={post.id}>
              <button
                onClick={() => onToggle(isExpanded ? null : post.id)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-muted/20"
              >
                {/* Status */}
                <span className={cn("flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", status.class)}>
                  <StatusIcon className="h-3 w-3" />
                  {status.label}
                </span>

                {/* Hook */}
                <p className="flex-1 truncate text-sm font-medium">{post.hook}</p>

                {/* Platforms */}
                <div className="flex gap-1.5">
                  {post.platforms.map((pid) => {
                    const pc = platformConfigs.find((c) => c.id === pid);
                    if (!pc) return null;
                    return (
                      <span
                        key={pid}
                        className={cn("rounded-full px-2 py-0.5 text-xs font-medium", pc.color)}
                      >
                        {pc.label.split(" ")[0]}
                      </span>
                    );
                  })}
                </div>

                {/* Date/time */}
                <span className="shrink-0 text-xs text-muted-foreground">
                  {formatDate(post.scheduledFor)} às {formatTime(post.scheduledFor)}
                </span>

                {isExpanded ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                )}
              </button>

              {isExpanded && (
                <div className="border-t border-border/30 bg-muted/10 px-5 py-5">
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    <div className="space-y-3">
                      <div>
                        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                          Hook
                        </p>
                        <p className="text-sm">{post.hook}</p>
                      </div>
                      <div>
                        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                          Ângulo
                        </p>
                        <p className="text-sm text-muted-foreground">{post.angle}</p>
                      </div>
                      <div>
                        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                          CTA
                        </p>
                        <p className="text-sm text-muted-foreground">{post.cta}</p>
                      </div>
                    </div>

                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                        Legenda auto-gerada
                      </p>
                      <pre className="whitespace-pre-wrap rounded-lg bg-muted/50 p-3 text-sm leading-relaxed text-muted-foreground">
                        {post.caption}
                      </pre>
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                        Publicação via
                      </p>
                      <div className="space-y-2">
                        {post.platforms.map((pid) => {
                          const pc = platformConfigs.find((c) => c.id === pid);
                          if (!pc) return null;
                          return (
                            <div
                              key={pid}
                              className="flex items-center justify-between rounded-md bg-muted/50 px-3 py-2"
                            >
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
                      <p className="mt-3 text-xs text-muted-foreground/60">
                        Conecte um MCP server de publicação para ativar o post automático.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
