"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  FolderGit2,
  GitCommitHorizontal,
  RefreshCw,
  Users,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { ContributionDay, GitHubActivityData } from "@/types";
import { cn, formatNumber } from "@/lib/utils";

type State =
  | { status: "loading" }
  | { status: "ready"; data: GitHubActivityData }
  | { status: "error" };

const levelStyles: Record<number, string> = {
  0: "bg-white/[0.04] border-white/[0.06]",
  1: "bg-violet-900/80 border-violet-800/60",
  2: "bg-violet-700 border-violet-600/60",
  3: "bg-violet-500 border-violet-400/60",
  4: "bg-fuchsia-400 border-fuchsia-300/70 shadow-[0_0_8px_rgba(232,121,249,0.55)]",
};

const WEEKDAYS = ["", "Пн", "", "Ср", "", "Пт", ""];

function ContributionCalendar({
  days,
  months,
}: {
  days: ContributionDay[];
  months: Array<{ label: string; index: number }>;
}) {
  const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const padded: Array<ContributionDay | null> = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...days,
  ];
  const weeks: Array<Array<ContributionDay | null>> = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }

  return (
    <div className="min-w-0">
      <div className="flex min-w-0 gap-2">
        <div className="mt-5 flex w-5 shrink-0 flex-col gap-[3px] pt-1 text-[9px] leading-[11px] text-muted/70">
          {WEEKDAYS.map((label, i) => (
            <span key={i} className="h-[11px]">
              {label}
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1 overflow-x-auto pb-1 [scrollbar-width:thin]">
          <div className="min-w-[640px]">
            <div className="relative mb-2 h-4 text-[10px] text-muted/80">
              {months.map((month, i) => {
                const next = months[i + 1]?.index ?? weeks.length;
                const span = next - month.index;
                return (
                  <span
                    key={`${month.label}-${month.index}`}
                    className="absolute top-0"
                    style={{
                      left: `${(month.index / weeks.length) * 100}%`,
                      width: `${(span / weeks.length) * 100}%`,
                    }}
                  >
                    {month.label}
                  </span>
                );
              })}
            </div>

            <div className="flex gap-[3px]">
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {Array.from({ length: 7 }, (_, di) => {
                    const day = week[di];
                    if (!day) {
                      return <span key={di} className="h-[11px] w-[11px]" />;
                    }
                    return (
                      <span
                        key={di}
                        title={`${day.date}: ${day.count} вкладов`}
                        aria-label={`${day.date}: ${day.count} вкладов`}
                        style={
                          day.count > 0
                            ? ({ "--day-delay": `${wi * 30 + di * 6}ms` } as CSSProperties)
                            : undefined
                        }
                        className={cn(
                          "h-[11px] w-[11px] rounded-[3px] border transition-transform duration-300 hover:scale-125",
                          levelStyles[day.level],
                          day.count > 0 && "contrib-day"
                        )}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 pl-7 text-[10px] text-muted">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-violet-400" />
          Вклад в open-source и личные проекты
        </span>
        <span className="flex items-center gap-1.5">
          Меньше
          {[0, 1, 2, 3, 4].map((level) => (
            <span key={level} className={cn("h-[10px] w-[10px] rounded-[2px] border", levelStyles[level])} />
          ))}
          Больше
        </span>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof GitCommitHorizontal;
  value: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <p className="font-display text-base font-semibold text-foreground">{value}</p>
        <p className="text-[11px] text-muted">{label}</p>
      </div>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="animate-pulse" aria-hidden>
      <div className="mb-4 h-4 w-40 rounded bg-white/5" />
      <div className="flex gap-[3px]">
        {Array.from({ length: 53 }, (_, i) => (
          <div key={i} className="flex flex-col gap-[3px]">
            {Array.from({ length: 7 }, (_, j) => (
              <span key={j} className="h-[11px] w-[11px] rounded-[3px] bg-white/5" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

async function requestActivity(signal?: AbortSignal): Promise<GitHubActivityData> {
  const res = await fetch("/api/github", { signal, cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as GitHubActivityData;
}

export function GithubActivity() {
  const [state, setState] = useState<State>({ status: "loading" });
  const cardRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  const retry = useCallback(() => {
    setState({ status: "loading" });
    requestActivity()
      .then((data) => setState({ status: "ready", data }))
      .catch(() => setState({ status: "error" }));
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    requestActivity(controller.signal)
      .then((data) => setState({ status: "ready", data }))
      .catch((error: Error) => {
        if (error.name !== "AbortError") setState({ status: "error" });
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const data = state.status === "ready" ? state.data : null;
  const hasCalendar = Boolean(data && data.contributions.length > 0);
  const profile = data?.profile ?? null;

  return (
    <section id="github" className="relative py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Open Source"
          title="GitHub Activity"
          description={`Моя активность на GitHub за последний год${profile ? ` · @${profile.login}` : ""}.`}
          action={
            <a
              href="https://github.com/AxsionTM"
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-violet-400/25 px-4 py-2 text-sm text-muted transition-colors hover:border-violet-400/60 hover:text-foreground"
            >
              <GitHubIcon className="h-4 w-4" />
              Профиль
              <ArrowUpRight className="h-4 w-4 text-violet-300" />
            </a>
          }
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_260px]">
          <div
            ref={cardRef}
            className={cn(
              "glass group/activity min-w-0 rounded-2xl p-4 transition-transform duration-700 ease-out will-change-transform sm:p-6",
              inView && "md:scale-[1.015]"
            )}
          >
            {state.status === "loading" ? (
              <>
                <p className="mb-4 text-xs text-muted">Загрузка активности…</p>
                <Skeleton />
              </>
            ) : null}

            {state.status === "error" ? (
              <div className="flex min-h-40 flex-col items-center justify-center gap-3 text-center">
                <AlertTriangle className="h-6 w-6 text-amber-300" />
                <p className="text-sm text-foreground">Не удалось загрузить данные GitHub</p>
                <p className="max-w-sm text-xs text-muted">
                  API временно недоступен. Попробуйте обновить или откройте профиль напрямую.
                </p>
                <button
                  type="button"
                  onClick={retry}
                  className="focus-ring inline-flex items-center gap-2 rounded-full border border-violet-400/30 px-4 py-2 text-xs text-foreground hover:bg-violet-500/10"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Повторить
                </button>
              </div>
            ) : null}

            {state.status === "ready" && hasCalendar ? (
              <ContributionCalendar days={data!.contributions} months={data!.months} />
            ) : null}

            {state.status === "ready" && !hasCalendar ? (
              <div className="flex min-h-40 flex-col items-center justify-center gap-3 text-center">
                <AlertTriangle className="h-6 w-6 text-amber-300" />
                <p className="text-sm text-foreground">Активность сейчас недоступна</p>
                <p className="max-w-sm text-xs text-muted">
                  GitHub не отдал данные о вкладах. Статистика профиля и ссылка на GitHub доступны рядом.
                </p>
                <button
                  type="button"
                  onClick={retry}
                  className="focus-ring inline-flex items-center gap-2 rounded-full border border-violet-400/30 px-4 py-2 text-xs text-foreground hover:bg-violet-500/10"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Повторить
                </button>
              </div>
            ) : null}
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            {profile ? (
              <>
                <StatCard
                  icon={GitCommitHorizontal}
                  value={hasCalendar ? formatNumber(data!.totalContributions) : "—"}
                  label="Вкладов за год"
                />
                <StatCard
                  icon={FolderGit2}
                  value={formatNumber(profile.publicRepos)}
                  label="Публичных репозиториев"
                />
                <StatCard icon={Users} value={formatNumber(profile.followers)} label="Подписчиков" />
              </>
            ) : (
              <>
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-[66px] animate-pulse rounded-xl border border-white/5 bg-white/[0.02]" />
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
