export function ProductCardSkeleton() {
  return (
    <div className="card overflow-hidden animate-pulse">
      <div className="aspect-square bg-black/5 dark:bg-white/5" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-1/3 rounded bg-black/5 dark:bg-white/5" />
        <div className="h-4 w-4/5 rounded bg-black/10 dark:bg-white/10" />
        <div className="h-3 w-1/2 rounded bg-black/5 dark:bg-white/5" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-6 w-16 rounded bg-black/10 dark:bg-white/10" />
          <div className="h-9 w-9 rounded-full bg-black/10 dark:bg-white/10" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
