import { ArrowUpRight, Bot, Boxes, ExternalLink, LineChart, ListChecks } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ProjectGallery } from "@/components/ui/ProjectGallery";
import type { Project, ProjectIcon } from "@/types";
import { cn } from "@/lib/utils";

const iconMap: Record<ProjectIcon, typeof ListChecks> = {
  tasks: ListChecks,
  system: Boxes,
  tracker: LineChart,
  bot: Bot,
};

function ProjectCover({ project, index }: { project: Project; index: number }) {
  const Icon = iconMap[project.icon];
  return (
    <div
      className="relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl border border-white/5"
      style={{
        background: `radial-gradient(120% 100% at 20% 0%, ${project.accent}33, transparent 55%), radial-gradient(100% 100% at 100% 100%, ${project.accent}22, transparent 50%), linear-gradient(160deg, #140b24, #08050f 70%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at center, #000 20%, transparent 75%)",
        }}
      />
      <span className="absolute top-3 left-4 font-mono text-[10px] tracking-widest text-white/30">
        0{index + 1}
      </span>
      <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm">
        <Icon className="h-9 w-9" style={{ color: project.accent }} strokeWidth={1.5} />
      </div>
      <div
        aria-hidden
        className="absolute -bottom-10 left-1/2 h-28 w-48 -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: project.accent, opacity: 0.25 }}
      />
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.github && !project.demo) return null;
  return (
    <div className="flex items-center gap-2">
      {project.github ? (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} на GitHub`}
          className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-violet-400/50 hover:text-foreground"
        >
          <GitHubIcon className="h-4 w-4" />
        </a>
      ) : null}
      {project.demo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} — демо`}
          className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-violet-400/50 hover:text-foreground"
        >
          <ExternalLink className="h-4 w-4" />
        </a>
      ) : null}
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Портфолио"
            title="Мои проекты"
            description="Реальные работы, которые демонстрируют мои навыки в разработке и решении задач."
            action={
              <a
                href="https://github.com/AxsionTM?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-violet-400/25 px-4 py-2 text-sm text-muted transition-colors hover:border-violet-400/60 hover:text-foreground"
              >
                Все проекты
                <ArrowUpRight className="h-4 w-4 text-violet-300" />
              </a>
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08}>
              <article className="glass glass-hover group relative h-full overflow-hidden rounded-2xl p-3 transition-transform">
                {project.images?.length ? (
                  <ProjectGallery
                    images={project.images}
                    title={project.title}
                    accent={project.accent}
                  />
                ) : (
                  <ProjectCover project={project} index={index} />
                )}
                <div className="flex flex-col gap-3 px-2 pt-4 pb-2">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {project.title}
                    </h3>
                    <ProjectLinks project={project} />
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{project.description}</p>
                  <ul className="flex flex-wrap gap-2 pt-1" aria-label="Технологии проекта">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className={cn(
                          "rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-violet-200/80"
                        )}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
