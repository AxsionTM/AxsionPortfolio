interface Flake {
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  drift: number;
}

/** Детерминированный генератор: одинаковый результат на сервере и клиенте. */
function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

const random = seeded(42);

const flakes: Flake[] = Array.from({ length: 34 }, () => ({
  left: random() * 100,
  size: 2 + random() * 4,
  duration: 10 + random() * 14,
  delay: -random() * 24,
  opacity: 0.25 + random() * 0.45,
  drift: (random() - 0.5) * 70,
}));

/** Декоративный снегопад. Скрывается при prefers-reduced-motion через CSS. */
export function Snow() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {flakes.map((flake, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            ["--snow-drift" as string]: `${flake.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
