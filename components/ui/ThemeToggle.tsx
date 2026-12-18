"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";

const emptySubscribe = () => () => {};

/** true только после гидратации, без setState в эффекте. */
function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const order = ["system", "light", "dark"] as const;
type ThemeName = (typeof order)[number];

const labels: Record<ThemeName, string> = {
  system: "системная",
  light: "светлая",
  dark: "тёмная",
};

const icons = {
  system: Monitor,
  light: Sun,
  dark: Moon,
};

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  const current: ThemeName = mounted && theme ? (theme as ThemeName) : "system";
  const Icon = icons[current] ?? Monitor;
  const next = order[(order.indexOf(current) + 1) % order.length];

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Тема: ${labels[current]}. Переключить на ${labels[next]}`}
      title={`Тема: ${labels[current]}`}
      className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-violet-400/25 bg-[var(--chip-bg)] text-foreground transition-all duration-500 hover:border-violet-400/60 hover:bg-violet-500/10 hover:shadow-[0_0_22px_-6px_rgba(168,85,247,0.8)]"
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}
