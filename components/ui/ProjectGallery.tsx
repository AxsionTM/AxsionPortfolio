"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { cn } from "@/lib/utils";

interface ProjectGalleryProps {
  images: string[];
  title: string;
  accent: string;
  interval?: number;
}

/**
 * Галерея скриншотов проекта: автопрокрутка, стрелки, индикаторы
 * и полноэкранный просмотр по клику.
 */
export function ProjectGallery({
  images,
  title,
  accent,
  interval = 2000,
}: ProjectGalleryProps) {
  const count = images.length;
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const changeIndex = useCallback(
    (next: number) => {
      if (next === index) return;
      setPrevious(index);
      setIndex(next);
    },
    [index]
  );

  const go = useCallback(
    (direction: number) => {
      changeIndex((index + direction + count) % count);
    },
    [changeIndex, index, count]
  );

  useEffect(() => {
    if (previous === null) return;
    const timer = setTimeout(() => setPrevious(null), 1000);
    return () => clearTimeout(timer);
  }, [previous, index]);

  useEffect(() => {
    if (paused || count < 2 || lightboxIndex !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      setPrevious(index);
      setIndex((index + 1) % count);
    }, interval);

    return () => clearInterval(timer);
  }, [paused, count, interval, index, lightboxIndex]);

  if (count === 0) return null;

  return (
    <div
      className="group/gallery relative aspect-[16/9] overflow-hidden rounded-xl border border-white/5 bg-[#0a0612] transition-[border-color,box-shadow] duration-500 hover:border-violet-400/30 hover:shadow-[0_0_45px_-12px_rgba(168,85,247,0.7)]"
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
      {previous !== null ? (
        <Image
          src={images[previous]}
          alt=""
          aria-hidden
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top"
        />
      ) : null}
      <Image
        key={images[index]}
        src={images[index]}
        alt={`${title} — скриншот ${index + 1} из ${count}`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="gallery-slide object-cover object-top transition-transform duration-1000 ease-out group-hover/gallery:scale-[1.02]"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/20"
      />

      <button
        type="button"
        onClick={() => setLightboxIndex(index)}
        aria-label={`Открыть скриншот ${title} на весь экран`}
        className="focus-ring absolute inset-0 z-10 cursor-zoom-in"
      >
        <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover/gallery:bg-black/25 group-hover/gallery:opacity-100">
          <span className="flex h-12 w-12 scale-90 items-center justify-center rounded-full border border-white/20 bg-black/50 backdrop-blur transition-transform duration-300 group-hover/gallery:scale-100">
            <Maximize2 className="h-5 w-5 text-white" />
          </span>
        </span>
      </button>

      <span className="pointer-events-none absolute top-3 right-3 z-20 rounded-full border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-white/80 backdrop-blur">
        {index + 1} / {count}
      </span>

      {count > 1 ? (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Предыдущее изображение"
            className="focus-ring absolute top-1/2 left-3 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/90 opacity-0 backdrop-blur transition-all duration-300 hover:scale-110 hover:border-violet-400/60 hover:bg-violet-500/20 hover:shadow-[0_0_20px_-4px_rgba(168,85,247,0.9)] focus-visible:opacity-100 group-hover/gallery:opacity-100 max-sm:opacity-100"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Следующее изображение"
            className="focus-ring absolute top-1/2 right-3 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/90 opacity-0 backdrop-blur transition-all duration-300 hover:scale-110 hover:border-violet-400/60 hover:bg-violet-500/20 hover:shadow-[0_0_20px_-4px_rgba(168,85,247,0.9)] focus-visible:opacity-100 group-hover/gallery:opacity-100 max-sm:opacity-100"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-3 left-1/2 z-20 flex max-w-[85%] -translate-x-1/2 items-center gap-1.5 overflow-hidden rounded-full border border-white/10 bg-black/45 px-2.5 py-1.5 backdrop-blur">
            {images.map((image, i) => (
              <button
                key={image}
                type="button"
                onClick={() => changeIndex(i)}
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

      <AnimatePresence>
        {lightboxIndex !== null ? (
          <ImageLightbox
            key="lightbox"
            images={images}
            index={lightboxIndex}
            title={title}
            onClose={() => setLightboxIndex(null)}
            onNavigate={setLightboxIndex}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
