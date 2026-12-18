"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectGalleryProps {
  images: string[];
  title: string;
  accent: string;
  interval?: number;
}

/**
 * Галерея скриншотов проекта: автопрокрутка, стрелки, индикаторы.
 * Останавливается при наведении/фокусе и при prefers-reduced-motion.
 */
export function ProjectGallery({
  images,
  title,
  accent,
  interval = 2000,
}: ProjectGalleryProps) {
  const count = images.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (direction: number) => {
      setIndex((current) => (current + direction + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, interval);

    return () => clearInterval(timer);
  }, [paused, count, interval, index]);

  if (count === 0) return null;

  return (
    <div
      className="group/gallery relative aspect-[16/9] overflow-hidden rounded-xl border border-white/5 bg-[#0a0612]"
      role="group"
      aria-roledescription="карусель"
      aria-label={`Галерея проекта ${title}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setPaused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(1);
        }
      }}
      tabIndex={0}
    >
      <Image
        key={images[index]}
        src={images[index]}
        alt={`${title} — скриншот ${index + 1} из ${count}`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="animate-fade-in object-cover object-top"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/20"
      />

      <span className="absolute top-3 right-3 rounded-full border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-white/80 backdrop-blur">
        {index + 1} / {count}
      </span>

      {count > 1 ? (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Предыдущее изображение"
            className="focus-ring absolute top-1/2 left-3 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/90 opacity-0 backdrop-blur transition-all hover:bg-black/70 focus-visible:opacity-100 group-hover/gallery:opacity-100 max-sm:opacity-100"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Следующее изображение"
            className="focus-ring absolute top-1/2 right-3 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/90 opacity-0 backdrop-blur transition-all hover:bg-black/70 focus-visible:opacity-100 group-hover/gallery:opacity-100 max-sm:opacity-100"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-3 left-1/2 flex max-w-[85%] -translate-x-1/2 items-center gap-1.5 overflow-hidden rounded-full border border-white/10 bg-black/45 px-2.5 py-1.5 backdrop-blur">
            {images.map((image, i) => (
              <button
                key={image}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Показать изображение ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === index ? "w-4 bg-white" : "w-1.5 bg-white/35 hover:bg-white/60"
                )}
                style={i === index ? { backgroundColor: accent } : undefined}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
