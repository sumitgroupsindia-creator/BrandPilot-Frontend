import { cn } from '../lib/cn'

export function Badge({ className, variant = 'default', children, ...props }) {
  const variants = {
    default: 'bg-muted text-fg-secondary',
    brand: 'bg-brand/10 text-brand',
    success: 'bg-success/10 text-success',
    danger: 'bg-danger/10 text-danger',
    warning: 'bg-warning/15 text-warning',
    premium: 'gradient-hero text-white',
    outline: 'border border-border-strong text-fg-secondary',
  }
  return (
    <span {...props} className={cn(
      'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold',
      variants[variant], className,
    )}>{children}</span>
  )
}

export function Chip({ active, onClick, children, className, icon: Icon }) {
  return (
    <button type="button" onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap',
        active
          ? 'bg-brand border-brand text-brand-fg shadow-[0_4px_14px_rgba(249,115,22,0.35)]'
          : 'bg-surface border-border-soft text-fg-secondary hover:border-border-strong hover:text-fg',
        className,
      )}>
      {Icon && <Icon size={14} />}
      {children}
    </button>
  )
}
