import { cn } from '../lib/cn'

export function EmptyState({ icon: Icon, title, description, action, className }) {
  return (
    <div className={cn(
      'flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border-strong bg-surface/50 px-6 py-16 text-center',
      className,
    )}>
      {Icon && (
        <div className="grid h-16 w-16 place-items-center rounded-2xl gradient-card text-brand">
          <Icon size={28} />
        </div>
      )}
      {title && <h3 className="text-lg font-bold">{title}</h3>}
      {description && <p className="max-w-sm text-sm text-fg-muted">{description}</p>}
      {action}
    </div>
  )
}

export function ErrorState({ title = 'Something went wrong', description, onRetry }) {
  return (
    <EmptyState
      title={title}
      description={description}
      action={onRetry ? (
        <button onClick={onRetry}
          className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-brand-fg shadow">
          Try again
        </button>
      ) : null}
    />
  )
}
