import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  children: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-linear-to-r from-violet-600 to-fuchsia-500 text-white shadow-[0_10px_40px_-12px_rgba(168,85,247,0.9)] hover:from-violet-500 hover:to-fuchsia-400",
  outline:
    "border border-violet-400/30 bg-[var(--chip-bg)] text-foreground hover:border-violet-400/60 hover:bg-violet-500/10 hover:shadow-[0_0_30px_-10px_rgba(168,85,247,0.8)]",
  ghost: "text-muted hover:text-foreground hover:bg-black/5 dark:hover:bg-[var(--chip-bg)]",
};

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <a
      className={cn(
        "focus-ring inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}
