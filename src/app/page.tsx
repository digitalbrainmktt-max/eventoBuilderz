import {
  Eye,
  Bookmark,
  UserPlus,
  Zap,
  Send,
  TrendingUp,
  Flame,
  ArrowUpRight,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import {
  overviewStats,
  weeklyHeaters,
  recentHooks,
  upcomingPosts,
  trendingTopics,
  competitorHighlights,
} from "@/data/mock";

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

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

export default function OverviewPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Overview</h1>
        <p className="text-sm text-muted-foreground">
          Resumo da semana — {new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard
          label="Views"
          value={formatNumber(overviewStats.totalViews)}
          change={overviewStats.viewsChange}
          icon={Eye}
        />
        <StatCard
          label="Saves"
          value={formatNumber(overviewStats.totalSaves)}
          change={overviewStats.savesChange}
          icon={Bookmark}
        />
        <StatCard
          label="Novos seguidores"
          value={formatNumber(overviewStats.newFollowers)}
          change={overviewStats.followersChange}
          icon={UserPlus}
        />
        <StatCard
          label="Hooks salvos"
          value={overviewStats.hooksSaved.toString()}
          change={overviewStats.hooksChange}
          icon={Zap}
        />
        <StatCard
          label="Agendados"
          value={overviewStats.scheduledPosts.toString()}
          icon={Send}
        />
        <StatCard
          label="Em Alta"
          value={overviewStats.trendingTopics.toString()}
          icon={TrendingUp}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Weekly Heaters */}
        <section className="rounded-xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <Flame className="h-5 w-5 text-terracotta-light" />
            <h2 className="text-lg font-semibold">Heaters da semana</h2>
          </div>
          <div className="space-y-3">
            {weeklyHeaters.map((item, i) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-lg bg-muted/50 p-3"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-terracotta/20 text-sm font-bold text-terracotta-light">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium">{item.title}</p>
                  <div className="mt-1 flex gap-3 text-xs text-muted-foreground">
                    <span>{formatNumber(item.views)} views</span>
                    <span>{formatNumber(item.saves)} saves</span>
                    <span>{formatNumber(item.shares)} shares</span>
                  </div>
                </div>
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs capitalize text-muted-foreground">
                  {item.platform}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Hooks */}
        <section className="rounded-xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <Zap className="h-5 w-5 text-terracotta-light" />
            <h2 className="text-lg font-semibold">Hooks recentes</h2>
          </div>
          <div className="space-y-3">
            {recentHooks.map((hook) => (
              <div
                key={hook.id}
                className="rounded-lg bg-muted/50 p-3"
              >
                <p className="text-sm font-medium leading-relaxed">
                  &ldquo;{hook.hook}&rdquo;
                </p>
                <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{hook.source}</span>
                  <span className="rounded-full bg-terracotta/15 px-2 py-0.5 text-terracotta-light">
                    {hook.category}
                  </span>
                  <span className="ml-auto">{formatDate(hook.savedAt)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Posts */}
        <section className="rounded-xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <Send className="h-5 w-5 text-terracotta-light" />
            <h2 className="text-lg font-semibold">Próximos posts</h2>
          </div>
          <div className="space-y-3">
            {upcomingPosts.map((post) => (
              <div
                key={post.id}
                className="flex items-center gap-4 rounded-lg bg-muted/50 p-3"
              >
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium">{post.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatDate(post.scheduledFor)} às {formatTime(post.scheduledFor)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs capitalize text-muted-foreground">
                    {post.platform}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      post.status === "scheduled"
                        ? "bg-success/15 text-success"
                        : "bg-warning/15 text-warning"
                    }`}
                  >
                    {post.status === "scheduled" ? "agendado" : "rascunho"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Trending + Competitors */}
        <section className="rounded-xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-terracotta-light" />
            <h2 className="text-lg font-semibold">Em Alta + Concorrentes</h2>
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Notícias quentes
          </p>
          <div className="mb-4 space-y-2">
            {trendingTopics.map((topic) => (
              <div
                key={topic.id}
                className="flex items-center gap-3 rounded-lg bg-muted/50 p-3"
              >
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium">{topic.topic}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {topic.source} · {formatDate(topic.publishedAt)}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <Flame className="h-3 w-3 text-terracotta-light" />
                  <span className="text-xs font-semibold text-terracotta-light">
                    {topic.hookPotential}/10
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Top reels dos concorrentes
          </p>
          <div className="space-y-2">
            {competitorHighlights.map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-3 rounded-lg bg-muted/50 p-3"
              >
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium">{c.topReel}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {c.creator} · {formatNumber(c.views)} views
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs text-success">
                  <ArrowUpRight className="h-3 w-3" />
                  {c.engagement}%
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
