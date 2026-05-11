export function SkeletonRows() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 7 }).map((_, index) => (
        <div key={index} className="h-12 animate-pulse rounded-md bg-slate-100 dark:bg-zinc-800" />
      ))}
    </div>
  );
}
