export function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-violet-700/25 blur-[120px]" />
      <div className="absolute top-24 -left-24 h-72 w-72 rounded-full bg-fuchsia-600/15 blur-[100px]" />
      <div className="absolute top-40 -right-16 h-80 w-80 rounded-full bg-indigo-600/20 blur-[110px]" />
      <div className="absolute inset-0 grid-overlay opacity-60" />
    </div>
  );
}
