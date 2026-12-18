"use client";

import { useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface ImageLightboxProps {
  images: string[];
  index: number;
  title: string;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/** Полноэкранный просмотр скриншотов: стрелки, клавиатура, закрытие по Esc/фону. */
export function ImageLightbox({
  images,
  index,
  title,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const reduced = useReducedMotion();
  const count = images.length;

  const go = useCallback(
    (direction: number) => onNavigate((index + direction + count) % count),
    [index, count, onNavigate]
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [go, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Просмотр скриншотов: ${title}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.4, ease: "easeOut" }}
      className="fixed inset-0 z-[100] flex flex-col bg-black/70 backdrop-blur-2xl"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-medium text-white">{title}</p>
          <p className="font-mono text-[11px] text-white/50">
            {index + 1} / {count}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть просмотр"
          className="focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all hover:rotate-90 hover:border-violet-400/50 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-16"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <motion.div
          key={images[index]}
          initial={reduced ? false : { opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex max-h-[80vh] max-w-[90vw] items-center justify-center"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- размеры контейнера должны совпадать с натуральными размерами скриншота */}
          <img
            src={images[index]}
            alt={`${title} — скриншот ${index + 1} из ${count}`}
            decoding="async"
            className="h-auto max-h-[80vh] w-auto max-w-[90vw] rounded-xl object-contain shadow-[0_0_90px_-20px_rgba(168,85,247,0.6)]"
          />
        </motion.div>

        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Предыдущее изображение"
              className="focus-ring absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/90 backdrop-blur transition-all hover:scale-110 hover:border-violet-400/60 hover:bg-violet-500/20 sm:left-5 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Следующее изображение"
              className="focus-ring absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/90 backdrop-blur transition-all hover:scale-110 hover:border-violet-400/60 hover:bg-violet-500/20 sm:right-5 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        ) : null}
      </div>

      <div className="flex justify-center gap-1.5 pb-6">
        {images.map((image, i) => (
          <button
            key={image}
            type="button"
            onClick={() => onNavigate(i)}
            aria-label={`Показать изображение ${i + 1}`}
            aria-current={i === index}
            className={
              i === index
                ? "h-1.5 w-6 rounded-full bg-violet-400 transition-all"
                : "h-1.5 w-1.5 rounded-full bg-white/25 transition-all hover:bg-white/50"
            }
          />
        ))}
      </div>
    </motion.div>,
    document.body
  );
}
