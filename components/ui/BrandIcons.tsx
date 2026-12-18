import { siGithub, siTelegram } from "simple-icons";

interface BrandIconProps {
  className?: string;
}

function Svg({ path, className, title }: { path: string; className?: string; title: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      role="img"
      aria-label={title}
    >
      <path d={path} />
    </svg>
  );
}

export function GitHubIcon({ className }: BrandIconProps) {
  return <Svg path={siGithub.path} className={className} title="GitHub" />;
}

export function TelegramIcon({ className }: BrandIconProps) {
  return <Svg path={siTelegram.path} className={className} title="Telegram" />;
}
