import { ArrowUpRight, Bot, Boxes, ExternalLink, LineChart, ListChecks } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ProjectGallery } from "@/components/ui/ProjectGallery";
import type { Project, ProjectIcon } from "@/types";

const iconMap: Record<ProjectIcon, typeof ListChecks> = {
  tasks: ListChecks,
  system: Boxes,
  tracker: LineChart,
  bot: Bot,
};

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
          className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--chip-border)] text-muted transition-all duration-300 hover:border-violet-400/50 hover:text-foreground hover:shadow-[0_0_20px_-5px_rgba(168,85,247,0.9)]"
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
          className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--chip-border)] text-muted transition-all duration-300 hover:border-violet-400/50 hover:text-foreground hover:shadow-[0_0_20px_-5px_rgba(168,85,247,0.9)]"
        >
          <ExternalLink className="h-4 w-4" />
        </a>
      ) : null}
    </div>
  );
}

function ProjectTags({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Технологии проекта">
      {project.tags.map((tag, i) => (
        <li
          key={tag}
          style={{ transitionDelay: `${i * 70}ms` }}
          className="rounded-full border border-[var(--chip-border)] bg-[var(--chip-bg)] px-2.5 py-1 font-mono text-[11px] text-violet-700/90 transition-all duration-500 ease-out group-hover:border-violet-400/45 group-hover:bg-violet-500/10 group-hover:text-violet-900 group-hover:shadow-[0_0_16px_-4px_rgba(168,85,247,0.75)] dark:text-violet-200/80 dark:group-hover:text-violet-100"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  const Icon = iconMap[project.icon];
  return (
    <article className="glass glass-hover group overflow-hidden rounded-2xl p-3 sm:p-4">
      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-6">
        <ProjectGallery
          images={project.images!}
          title={project.title}
          accent={project.accent}
        />
        <div className="flex flex-col gap-3 px-2 pb-2 lg:px-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-600 dark:text-violet-300">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="text-[11px] tracking-wide text-violet-600 dark:text-violet-300/70 uppercase">
                  Избранный проект
                </p>
              </div>
            </div>
            <ProjectLinks project={project} />
          </div>
          <p className="text-sm leading-relaxed text-muted">{project.description}</p>
          <ProjectTags project={project} />
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="focus-ring mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-linear-to-r from-violet-600 to-fuchsia-500 px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              Открыть демо
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function CompactProject({ project }: { project: Project }) {
  const Icon = iconMap[project.icon];
  return (
    <article className="glass glass-hover group flex h-full flex-col gap-3 rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-600 dark:text-violet-300">
          <Icon className="h-5 w-5" />
        </span>
        <ProjectLinks project={project} />
      </div>
      <h3 className="font-display text-base font-semibold text-foreground">{project.title}</h3>
      <p className="text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="mt-auto pt-2">
        <ProjectTags project={project} />
      </div>
    </article>
  );
}

export function Projects() {
  const featured = projects.find((project) => project.images?.length) ?? null;
  const rest = projects.filter((project) => project !== featured);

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
                <ArrowUpRight className="h-4 w-4 text-violet-600 dark:text-violet-300" />
              </a>
            }
          />
        </Reveal>

        <div className="mt-10 space-y-5">
          {featured ? (
            <Reveal>
              <FeaturedProject project={featured} />
            </Reveal>
          ) : null}

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.07} className="h-full">
                <CompactProject project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
