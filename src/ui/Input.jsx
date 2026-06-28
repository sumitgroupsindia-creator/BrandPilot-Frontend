import { forwardRef } from 'react'
import { cn } from '../lib/cn'

export const Input = forwardRef(function Input({ className, leftIcon, rightIcon, ...props }, ref) {
  return (
    <div className={cn('relative flex items-center', className)}>
      {leftIcon && (
        <span className="pointer-events-none absolute left-3 text-fg-muted">{leftIcon}</span>
      )}
      <input ref={ref}
        className={cn(
          'h-11 w-full rounded-xl border border-border-soft bg-surface px-3.5 py-2 text-sm text-fg placeholder:text-fg-muted',
          'transition-colors focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/30',
          'disabled:opacity-50',
          leftIcon && 'pl-10',
          rightIcon && 'pr-10',
        )}
        {...props}
      />
      {rightIcon && (
        <span className="absolute right-3 text-fg-muted">{rightIcon}</span>
      )}
    </div>
  )
})

export const Textarea = forwardRef(function Textarea({ className, ...props }, ref) {
  return (
    <textarea ref={ref}
      className={cn(
        'min-h-[96px] w-full rounded-xl border border-border-soft bg-surface px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted',
        'transition-colors focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/30',
        'resize-y',
        className,
      )} {...props}
    />
  )
})

export const Select = forwardRef(function Select({ className, children, ...props }, ref) {
  return (
    <select ref={ref}
      className={cn(
        'h-11 w-full rounded-xl border border-border-soft bg-surface px-3.5 text-sm text-fg',
        'focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/30',
        className,
      )} {...props}>
      {children}
    </select>
  )
})

export function Field({ label, hint, error, children, className }) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && <label className="text-xs font-semibold text-fg-secondary uppercase tracking-wide">{label}</label>}
      {children}
      {hint && !error && <p className="text-xs text-fg-muted">{hint}</p>}
      {error && <p className="text-xs text-danger font-medium">{error}</p>}
    </div>
  )
}
