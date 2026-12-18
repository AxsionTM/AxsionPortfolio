import { ArrowUpRight, Mail } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { GitHubIcon, TelegramIcon } from "@/components/ui/BrandIcons";

const contacts = [
  {
    label: "Email",
    value: "maxim.dev.builds@gmail.com",
    href: "mailto:maxim.dev.builds@gmail.com",
    icon: Mail,
    accent: "from-violet-500/25 to-fuchsia-500/10",
    external: false,
  },
  {
    label: "Telegram",
    value: "@AxsionTM",
    href: "https://t.me/AxsionTM",
    icon: TelegramIcon,
    accent: "from-sky-500/25 to-violet-500/10",
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/AxsionTM",
    href: "https://github.com/AxsionTM",
    icon: GitHubIcon,
    accent: "from-fuchsia-500/25 to-violet-500/10",
    external: true,
  },
];

export function Contacts() {
  return (
    <section id="contacts" className="relative py-20 sm:py-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Связаться"
            title="Контакты"
            description="Всегда рад обсудить проекты, сотрудничество или просто поговорить о разработке."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contacts.map(({ label, value, href, icon: Icon, accent, external }, index) => (
            <Reveal key={label} delay={index * 0.06}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="glass glass-hover group flex h-full items-center gap-4 rounded-2xl p-5"
              >
                <span
                  className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${accent} text-foreground`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] tracking-widest text-muted uppercase">{label}</span>
                  <span className="mt-0.5 block truncate text-sm text-foreground">{value}</span>
                </span>
                <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="glass relative mt-6 overflow-hidden rounded-2xl p-6 sm:p-8">
            <div
              aria-hidden
              className="absolute -top-24 right-0 h-56 w-56 rounded-full bg-violet-600/30 blur-3xl"
            />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs tracking-[0.25em] text-violet-600 dark:text-violet-300/80 uppercase">Открыт к работе</p>
                <p className="font-display mt-2 text-lg font-semibold text-foreground sm:text-xl">
                  Ищу junior-позиции и интересные проекты
                </p>
                <p className="mt-1 text-sm text-muted">
                  Full-stack, фронтенд, бэкенд или автоматизация — расскажите о задаче.
                </p>
              </div>
              <a
                href="mailto:maxim.dev.builds@gmail.com"
                className="focus-ring inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-linear-to-r from-violet-600 to-fuchsia-500 px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                Написать мне
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
