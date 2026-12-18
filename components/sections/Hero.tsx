"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Code2, Layers, Mail, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Aurora } from "@/components/ui/Aurora";
import { Logo } from "@/components/ui/Logo";
import { GitHubIcon } from "@/components/ui/BrandIcons";

const directions = [
  {
    icon: Code2,
    title: "Разработка веб-приложений",
    text: "Полный цикл: интерфейс, сервер, база данных.",
  },
  {
    icon: Layers,
    title: "Современный стек",
    text: "Next.js, React, TypeScript, Python.",
  },
  {
    icon: Zap,
    title: "Постоянное развитие",
    text: "Новые технологии и реальные проекты.",
  },
];

const codeLines: Array<Array<{ text: string; className: string }>> = [
  [
    { text: "def ", className: "text-fuchsia-400" },
    { text: "create_better_future", className: "text-violet-200" },
    { text: "():", className: "text-muted" },
  ],
  [
    { text: "    return ", className: "text-fuchsia-400" },
    { text: "{", className: "text-muted" },
  ],
  [
    { text: '        "code"', className: "text-emerald-300" },
    { text: ": ", className: "text-muted" },
    { text: "True", className: "text-amber-300" },
    { text: ",", className: "text-muted" },
  ],
  [
    { text: '        "learn"', className: "text-emerald-300" },
    { text: ": ", className: "text-muted" },
    { text: "True", className: "text-amber-300" },
    { text: ",", className: "text-muted" },
  ],
  [
    { text: '        "grow"', className: "text-emerald-300" },
    { text: ": ", className: "text-muted" },
    { text: "True", className: "text-amber-300" },
    { text: ",", className: "text-muted" },
  ],
  [{ text: "    }", className: "text-muted" }],
];

export function Hero() {
  const reduced = useReducedMotion();

  const fadeUp = (delay: number) =>
    reduced
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-16 sm:pt-36 md:pt-40">
      <Aurora />

      <div className="container-page relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <motion.span
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs text-emerald-700 dark:text-emerald-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Доступен для сотрудничества
            </motion.span>

            <motion.h1
              {...fadeUp(0.08)}
              className="font-display mt-6 text-[2rem] leading-[1.08] font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.6rem]"
            >
              Максим{" "}
              <span className="text-muted">(AxsionTM)</span>
              <br />
              <span className="text-gradient">Junior Full-stack Developer</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base"
            >
              Я — Максим, Junior Full-stack Developer. Разрабатываю веб-приложения,
              работаю с API, базами данных и серверной логикой. Мне интересно
              создавать удобные интерфейсы, автоматизировать процессы,
              интегрировать сервисы и работать с данными.
            </motion.p>

            <motion.div {...fadeUp(0.24)} className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#projects">
                Посмотреть проекты
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="https://github.com/AxsionTM" target="_blank" rel="noreferrer" variant="outline">
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </Button>
              <Button href="#contacts" variant="outline">
                <Mail className="h-4 w-4" />
                Написать мне
              </Button>
            </motion.div>
          </div>

          <motion.div
            {...fadeUp(0.2)}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="absolute -inset-6 rounded-[2rem] bg-violet-600/20 blur-3xl" aria-hidden />
            <div className="code-panel relative rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-muted">main.py</span>
                <span className="text-[10px] tracking-widest text-violet-300/70 uppercase">Python</span>
              </div>

              <div className="mt-4 font-mono text-xs leading-7 sm:text-[13px]">
                {codeLines.map((line, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="w-4 shrink-0 text-right text-white/20 select-none">{i + 1}</span>
                    <span className="whitespace-pre">
                      {line.map((token, j) => (
                        <span key={j} className={token.className === "text-muted" ? "text-slate-400" : token.className}>
                          {token.text}
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
                <div className="flex gap-4">
                  <span className="w-4 shrink-0 text-right text-white/20 select-none">7</span>
                  <span className="inline-block h-4 w-1.5 animate-pulse bg-violet-400/80" />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-3 pr-16 font-mono text-[10px] text-slate-400 sm:pr-20">
                <span>Python 3.12</span>
                <span className="flex items-center gap-1.5 text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  running
                </span>
              </div>
            </div>

            <div className="glass absolute -right-3 -bottom-8 flex h-24 w-24 animate-float items-center justify-center rounded-2xl sm:-right-6 sm:h-28 sm:w-28">
              <Logo size="lg" withWordmark={false} />
            </div>
          </motion.div>
        </div>

        <motion.div
          {...fadeUp(0.32)}
          className="mt-16 grid gap-3 sm:grid-cols-3 sm:gap-4 md:mt-20"
        >
          {directions.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="glass glass-hover group flex items-start gap-3 rounded-2xl p-4 sm:p-5"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300 transition-colors group-hover:bg-violet-500/25">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-medium text-foreground">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">{text}</p>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="mt-14 flex justify-center">
          <a
            href="#projects"
            aria-label="Прокрутить к проектам"
            className="focus-ring inline-flex h-11 w-7 items-start justify-center rounded-full border border-violet-400/25 p-1.5 text-violet-600 dark:text-violet-300 transition-colors hover:border-violet-400/60"
          >
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
