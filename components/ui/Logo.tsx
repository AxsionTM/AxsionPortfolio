import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  withWordmark?: boolean;
}

const sizes = {
  sm: { mark: "h-7 w-7", text: "text-sm" },
  md: { mark: "h-9 w-9", text: "text-base" },
  lg: { mark: "h-12 w-12", text: "text-lg" },
};

export function Logo({ className, size = "md", withWordmark = true }: LogoProps) {
  const s = sizes[size];
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative inline-flex items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 shadow-[0_0_24px_-6px_rgba(168,85,247,0.8)]",
          s.mark
        )}
      >
        <svg viewBox="0 0 32 32" fill="none" className="h-[65%] w-[65%]" aria-hidden>
          <defs>
            <linearGradient id="logo-gradient" x1="4" y1="30" x2="28" y2="2">
              <stop stopColor="#7c3aed" />
              <stop offset="0.55" stopColor="#a855f7" />
              <stop offset="1" stopColor="#e879f9" />
            </linearGradient>
          </defs>
          <path
            d="M16 4.5 27 27.5h-5.4L16 15.6l-5.6 11.9H5L16 4.5Z"
            fill="url(#logo-gradient)"
          />
          <path
            d="M11.6 23.2h8.8"
            stroke="url(#logo-gradient)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {withWordmark ? (
        <span className={cn("font-display font-semibold tracking-tight text-foreground", s.text)}>
          Axsion<span className="text-violet-600 dark:text-violet-300">TM</span>
        </span>
      ) : null}
    </span>
  );
}
