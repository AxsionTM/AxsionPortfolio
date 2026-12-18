import {
  siCss,
  siDjango,
  siDocker,
  siFastapi,
  siGit,
  siHtml5,
  siJavascript,
  siLinux,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siSqlite,
  siTypescript,
} from "simple-icons";
import { Braces } from "lucide-react";
import { cn } from "@/lib/utils";

interface SimpleIcon {
  title: string;
  path: string;
  hex: string;
}

const icons: Record<string, SimpleIcon> = {
  html5: siHtml5,
  css: siCss,
  javascript: siJavascript,
  typescript: siTypescript,
  react: siReact,
  nextdotjs: siNextdotjs,
  python: siPython,
  django: siDjango,
  fastapi: siFastapi,
  nodedotjs: siNodedotjs,
  postgresql: siPostgresql,
  mysql: siMysql,
  sqlite: siSqlite,
  git: siGit,
  docker: siDocker,
  linux: siLinux,
};

interface TechIconProps {
  slug: string | null;
  name: string;
  color: string;
  className?: string;
}

/** Настоящий логотип технологии из Simple Icons, с fallback на Lucide. */
export function TechIcon({ slug, name, color, className }: TechIconProps) {
  const icon = slug ? icons[slug] : undefined;

  if (!icon) {
    return <Braces className={cn("h-6 w-6", className)} style={{ color }} aria-label={name} />;
  }

  const isLightLogo = icon.hex.toLowerCase() === "ffffff";

  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-6 w-6", isLightLogo && "text-foreground", className)}
      style={isLightLogo ? undefined : { color }}
      role="img"
      aria-label={name}
    >
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
}
