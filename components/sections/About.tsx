import { BookOpen, Database, Layers, Workflow } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const focusAreas = [
  {
    icon: Layers,
    title: "Веб-разработка полного цикла",
    text: "Интерфейсы на React/Next.js и серверная логика.",
  },
  {
    icon: Database,
    title: "API и базы данных",
    text: "Проектирование схем, PostgreSQL, MySQL, SQLite.",
  },
  {
    icon: Workflow,
    title: "Автоматизация",
    text: "Боты, интеграции сервисов и обработка данных.",
  },
  {
    icon: BookOpen,
    title: "Постоянное обучение",
    text: "Изучаю новые технологии и применяю их в проектах.",
  },
];

function LogoArtwork() {
  return (
    <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-3xl border border-violet-400/10 bg-[radial-gradient(circle_at_50%_45%,rgba(124,58,237,0.35),transparent_60%)]">
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-10 rounded-full border border-violet-400/10" />
        <div className="absolute inset-20 rounded-full border border-violet-400/10" />
        <div className="absolute inset-32 rounded-full border border-violet-400/10" />
        <div className="absolute top-1/2 left-0 h-px w-full bg-linear-to-r from-transparent via-violet-400/20 to-transparent" />
        <div className="absolute top-0 left-1/2 h-full w-px bg-linear-to-b from-transparent via-violet-400/20 to-transparent" />
      </div>
      <div
        aria-hidden
        className="absolute h-56 w-56 rounded-full bg-violet-600/30 blur-3xl animate-glow"
      />
      <svg viewBox="0 0 32 32" fill="none" className="relative h-44 w-44 animate-float drop-shadow-[0_0_40px_rgba(168,85,247,0.65)] sm:h-56 sm:w-56">
        <defs>
          <linearGradient id="about-logo-gradient" x1="4" y1="30" x2="28" y2="2">
            <stop stopColor="#7c3aed" />
            <stop offset="0.55" stopColor="#a855f7" />
            <stop offset="1" stopColor="#e879f9" />
          </linearGradient>
        </defs>
        <path d="M16 4.5 27 27.5h-5.4L16 15.6l-5.6 11.9H5L16 4.5Z" fill="url(#about-logo-gradient)" />
        <path d="M11.6 23.2h8.8" stroke="url(#about-logo-gradient)" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <div className="absolute bottom-5 left-5 rounded-xl border border-white/10 bg-black/50 px-3 py-2 backdrop-blur-md">
        <p className="font-display text-sm font-semibold text-white">AxsionTM</p>
        <p className="text-[10px] tracking-wide text-violet-300/80 uppercase">Junior Full-stack Developer</p>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Кто я"
              title="Обо мне"
              description="Я — Максим, Junior Full-stack Developer. Разрабатываю веб-приложения, работаю с API, базами данных и серверной логикой."
            />
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Мне интересно создавать удобные интерфейсы, автоматизировать процессы,
              интегрировать различные сервисы и работать с данными. Постоянно изучаю новые
              технологии и совершенствую свои навыки.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {focusAreas.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-3 rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-600 dark:text-violet-300">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <LogoArtwork />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
