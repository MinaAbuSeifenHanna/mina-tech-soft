export default function GlobalLoading() {
  return (
    <div className="grid min-h-screen place-items-center bg-[#050816] px-6">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-8">
        <div className="mb-6 h-3 w-32 animate-pulse rounded-full bg-cyanGlow/60" />
        <div className="space-y-3">
          <div className="h-2 animate-pulse rounded-full bg-white/15" />
          <div className="h-2 w-11/12 animate-pulse rounded-full bg-white/10" />
          <div className="h-2 w-9/12 animate-pulse rounded-full bg-white/10" />
        </div>
        <div className="mt-8 flex items-center gap-2">
          <span className="h-2 w-2 animate-bounce rounded-full bg-cyanGlow [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-cyanGlow [animation-delay:-0.15s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-cyanGlow" />
          <span className="ml-3 text-xs uppercase tracking-[0.18em] text-slate-400">Loading Mina Tech Soft</span>
        </div>
      </div>
    </div>
  );
}
