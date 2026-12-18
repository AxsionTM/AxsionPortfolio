"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Главная", href: "#home" },
  { label: "Проекты", href: "#projects" },
  { label: "Стек", href: "#stack" },
  { label: "Обо мне", href: "#about" },
  { label: "Контакты", href: "#contacts" },
];

const GITHUB_URL = "https://github.com/AxsionTM";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="animate-fade-in fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6",
          scrolled
            ? "glass shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)]"
            : "border border-transparent bg-transparent"
        )}
      >
        <a href="#home" className="focus-ring rounded-lg" aria-label="AxsionTM — на главную">
          <Logo size="md" />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-full px-4 py-2 text-sm text-muted transition-all duration-300 hover:bg-black/5 dark:hover:bg-[var(--chip-bg)] hover:text-foreground hover:[text-shadow:0_0_18px_rgba(192,132,252,0.55)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="focus-ring hidden items-center gap-2 rounded-full border border-violet-400/25 bg-[var(--chip-bg)] px-4 py-2 text-sm text-foreground transition-colors hover:border-violet-400/60 hover:bg-violet-500/10 sm:inline-flex"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 text-violet-600 dark:text-violet-300" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-violet-400/25 bg-[var(--chip-bg)] text-foreground lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-violet-400/20 bg-[#0b0715]/95 p-3 shadow-2xl shadow-black/60 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Мобильная навигация">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="focus-ring rounded-xl px-4 py-3 text-sm text-foreground/85 transition-colors hover:bg-black/5 dark:hover:bg-[var(--chip-bg)] hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="focus-ring mt-2 inline-flex items-center gap-2 rounded-xl border border-violet-400/25 px-4 py-3 text-sm text-foreground"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="ml-auto h-4 w-4 text-violet-600 dark:text-violet-300" />
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
