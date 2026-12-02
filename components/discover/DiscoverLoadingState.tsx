export function DiscoverLoadingState() {
  return (
    <div aria-label="Loading events" aria-busy="true" role="status">
      <div className="mb-3 flex items-center justify-between">
        <div className="h-5 w-44 animate-pulse rounded-md bg-sunken" />
        <div className="h-4 w-16 animate-pulse rounded-full bg-sunken" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div
            className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
            key={item}
          >
            <div className="h-40 animate-pulse bg-sunken sm:h-44" />
            <div className="space-y-3 p-4">
              <div className="h-3 w-28 animate-pulse rounded-full bg-sunken" />
              <div className="h-4 w-4/5 animate-pulse rounded-md bg-sunken" />
              <div className="h-3 w-3/5 animate-pulse rounded-full bg-sunken" />
              <div className="mt-4 border-t border-border pt-3">
                <div className="h-4 w-24 animate-pulse rounded-md bg-sunken" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
