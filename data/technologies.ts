import type { TechCategory } from "@/types";

export const techCategories: TechCategory[] = [
  {
    title: "Frontend",
    items: [
      { name: "HTML", slug: "html5", color: "#E34F26" },
      { name: "CSS", slug: "css", color: "#1572B6" },
      { name: "JavaScript", slug: "javascript", color: "#F7DF1E" },
      { name: "TypeScript", slug: "typescript", color: "#3178C6" },
      { name: "React", slug: "react", color: "#61DAFB" },
      { name: "Next.js", slug: "nextdotjs", color: "#FFFFFF" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Python", slug: "python", color: "#3776AB" },
      { name: "Django", slug: "django", color: "#44B78B" },
      { name: "FastAPI", slug: "fastapi", color: "#009688" },
      { name: "Node.js", slug: "nodedotjs", color: "#5FA04E" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "PostgreSQL", slug: "postgresql", color: "#4169E1" },
      { name: "MySQL", slug: "mysql", color: "#4479A1" },
      { name: "SQLite", slug: "sqlite", color: "#003B57" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", slug: "git", color: "#F05032" },
      { name: "Docker", slug: "docker", color: "#2496ED" },
      { name: "Linux", slug: "linux", color: "#FCC624" },
      { name: "REST API", slug: null, color: "#a855f7", fallbackIcon: "api" },
    ],
  },
];
