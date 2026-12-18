import { techCategories } from "@/data/technologies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/TechIcon";

export function TechStack() {
  return (
    <section id="stack" className="relative py-20 sm:py-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Инструменты"
            title="Мой стек"
            description="Технологии, с которыми я работаю: от интерфейсов до баз данных и инфраструктуры."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {techCategories.map((category, index) => (
            <Reveal key={category.title} delay={index * 0.06}>
              <div className="glass glass-hover h-full rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-semibold tracking-wide text-foreground uppercase">
                    {category.title}
                  </h3>
                  <span className="font-mono text-[10px] text-violet-600 dark:text-violet-300/60">
                    {String(category.items.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-4 h-px w-full bg-linear-to-r from-violet-400/30 to-transparent" />
                <ul className="mt-4 grid grid-cols-1 gap-2.5">
                  {category.items.map((tech) => (
                    <li
                      key={tech.name}
                      className="group/tech glow-hover flex items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--chip-bg)] px-2.5 py-2 hover:bg-violet-500/5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-black/5 transition-transform duration-300 group-hover/tech:scale-110 dark:bg-white/5">
                        <TechIcon slug={tech.slug} name={tech.name} color={tech.color} className="h-4 w-4" />
                      </span>
                      <span className="truncate text-xs text-muted transition-colors group-hover/tech:text-foreground">
                        {tech.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
