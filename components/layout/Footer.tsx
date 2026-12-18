import { Mail } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { GitHubIcon, TelegramIcon } from "@/components/ui/BrandIcons";

const navItems = [
  { label: "Главная", href: "#home" },
  { label: "Проекты", href: "#projects" },
  { label: "Стек", href: "#stack" },
  { label: "Обо мне", href: "#about" },
  { label: "Контакты", href: "#contacts" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/AxsionTM", icon: GitHubIcon },
  { label: "Telegram", href: "https://t.me/AxsionTM", icon: TelegramIcon },
  { label: "Email", href: "mailto:maxim.dev.builds@gmail.com", icon: Mail },
];

export function Footer() {
  return (
    <footer className="relative mt-8 border-t border-[var(--line)]">
      <div className="container-page py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a href="#home" className="focus-ring inline-block rounded-lg" aria-label="AxsionTM — на главную">
              <Logo size="md" />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Junior Full-stack Developer. Создаю веб-приложения, работаю с API и данными.
            </p>
          </div>

          <nav aria-label="Навигация в подвале">
            <p className="mb-3 text-[11px] tracking-[0.2em] text-muted/70 uppercase">Навигация</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="focus-ring text-sm text-muted transition-all duration-300 hover:text-foreground hover:[text-shadow:0_0_16px_rgba(192,132,252,0.5)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-3 text-[11px] tracking-[0.2em] text-muted/70 uppercase">Соцсети</p>
            <div className="flex items-center gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  aria-label={label}
                  className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--chip-border)] text-muted transition-all duration-300 hover:border-violet-400/50 hover:text-foreground hover:shadow-[0_0_22px_-6px_rgba(168,85,247,0.9)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--line)] pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AxsionTM · Максим</p>
          <p className="font-mono tracking-widest text-violet-600 dark:text-violet-300/70 uppercase">Code. Learn. Grow.</p>
        </div>
      </div>
    </footer>
  );
}
