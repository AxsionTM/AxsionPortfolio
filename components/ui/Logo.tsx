import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

export function Logo({ className, size = "md" }: LogoProps) {
  return (
    <span
      className={cn(
        "font-display font-semibold tracking-tight text-foreground",
        sizes[size],
        className
      )}
    >
      Axsion<span className="text-violet-600 dark:text-violet-300">TM</span>
    </span>
  );
}
