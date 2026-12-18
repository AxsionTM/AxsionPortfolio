import Image from "next/image";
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

function AboutArtwork() {
  return (
    <div className="group relative aspect-square w-full overflow-hidden rounded-3xl border border-violet-400/10 bg-[#0a0612]">
      <Image
        src="/about/workspace.jpg"
        alt="Ночная кодинг-комната: разработчик за монитором, рядом кот"
        fill
        sizes="(max-width: 1024px) 100vw, 40vw"
        className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-black/80 via-black/5 to-transparent"
      />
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
            <AboutArtwork />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
