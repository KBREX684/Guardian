interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={`animate-pulse rounded-xl bg-slate-800 ${className ?? ""}`} />
  )
}

export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-surface-card p-6">
      <Skeleton className="h-5 w-2/3 mb-4" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-4/5 mb-2" />
      <Skeleton className="h-4 w-3/5" />
    </div>
  )
}
