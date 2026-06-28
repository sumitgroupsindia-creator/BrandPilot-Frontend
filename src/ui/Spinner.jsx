import { cn } from '../lib/cn'

export function Spinner({ className, size = 24 }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={cn('inline-block rounded-full border-[3px] border-border-soft border-t-brand animate-spin', className)}
    />
  )
}

export function CenterSpinner({ label }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <Spinner size={36} />
      {label && <p className="text-sm text-fg-muted">{label}</p>}
    </div>
  )
}
