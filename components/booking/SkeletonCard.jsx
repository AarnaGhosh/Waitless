export default function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 animate-pulse">
      <div className="w-9 h-9 rounded-lg bg-surface-2 mb-4" />
      <div className="h-4 w-2/3 bg-surface-2 rounded mb-2" />
      <div className="h-3 w-full bg-surface-2 rounded mb-1" />
      <div className="h-3 w-4/5 bg-surface-2 rounded mb-4" />
      <div className="h-3 w-1/2 bg-surface-2 rounded" />
    </div>
  );
}
