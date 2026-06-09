interface SkeletonLoaderProps {
  type: 'header' | 'category' | 'item'
}

export function SkeletonLoader({ type }: SkeletonLoaderProps) {
  if (type === 'header') {
    return (
      <div className="animate-pulse flex flex-col items-center">
        <div className="w-24 h-24 rounded-full bg-[var(--color-placeholder-bg)] mb-4" />
        <div className="w-48 h-6 bg-[var(--color-placeholder-bg)] rounded mb-2" />
        <div className="w-64 h-4 bg-[var(--color-placeholder-bg)] rounded" />
      </div>
    )
  }

  if (type === 'category') {
    return (
      <div className="animate-pulse flex gap-2">
        <div className="w-24 h-10 bg-[var(--color-placeholder-bg)] rounded-full" />
        <div className="w-28 h-10 bg-[var(--color-placeholder-bg)] rounded-full" />
        <div className="w-20 h-10 bg-[var(--color-placeholder-bg)] rounded-full" />
      </div>
    )
  }

  return (
    <div className="animate-pulse bg-[var(--color-card-bg)] rounded-xl border border-[var(--color-border)] overflow-hidden">
      <div className="w-full h-40 bg-[var(--color-placeholder-bg)]" />
      <div className="p-4 space-y-2">
        <div className="w-3/4 h-5 bg-[var(--color-placeholder-bg)] rounded" />
        <div className="w-full h-4 bg-[var(--color-placeholder-bg)] rounded" />
        <div className="w-1/2 h-4 bg-[var(--color-placeholder-bg)] rounded" />
      </div>
    </div>
  )
}
