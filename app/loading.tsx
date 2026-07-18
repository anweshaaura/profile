export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center bg-premium-light text-navy dark:bg-premium-dark dark:text-white">
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-16 w-16">
          <span className="absolute inset-0 rounded-full border-4 border-sky/20" />
          <span className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-sky" />
        </div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-navy/60 dark:text-white/65">
          Loading Portfolio
        </p>
      </div>
    </div>
  );
}
