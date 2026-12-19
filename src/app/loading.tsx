export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="h-8 w-44 animate-pulse rounded-lg bg-slate-200" />
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="h-44 w-full animate-pulse bg-slate-200" />
            <div className="space-y-3 p-4">
              <div className="h-4 w-20 animate-pulse rounded-full bg-slate-200" />
              <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-slate-200" />
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
                <div className="h-7 w-20 animate-pulse rounded-lg bg-slate-200" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}