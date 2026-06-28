import { forwardRef } from 'react'
import { cn } from '../lib/cn'

export const Card = forwardRef(function Card({ className, glass, ...props }, ref) {
  return (
    <div ref={ref} {...props}
      className={cn(
        'rounded-2xl border border-border-soft bg-surface text-fg shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_rgba(15,23,42,0.05)]',
        glass && 'glass',
        className,
      )} />
  )
})

export function CardHeader({ className, ...props }) {
  return <div className={cn('flex flex-col gap-1.5 p-5', className)} {...props} />
}
export function CardTitle({ className, ...props }) {
  return <h3 className={cn('text-lg font-bold tracking-tight', className)} {...props} />
}
export function CardDescription({ className, ...props }) {
  return <p className={cn('text-sm text-fg-muted', className)} {...props} />
}
export function CardContent({ className, ...props }) {
  return <div className={cn('p-5 pt-0', className)} {...props} />
}
export function CardFooter({ className, ...props }) {
  return <div className={cn('flex items-center gap-2 p-5 pt-0', className)} {...props} />
}
