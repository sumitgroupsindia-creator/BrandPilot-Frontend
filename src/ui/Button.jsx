import { forwardRef } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '../lib/cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-app active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary: 'bg-brand text-brand-fg shadow-[0_8px_24px_rgba(249,115,22,0.35)] hover:shadow-[0_12px_32px_rgba(249,115,22,0.45)] hover:brightness-105',
        gradient: 'gradient-hero text-white shadow-[0_8px_28px_rgba(236,72,153,0.35)] hover:brightness-110',
        secondary: 'bg-fg text-fg-inverse hover:opacity-90',
        outline: 'bg-transparent text-fg border border-border-strong hover:bg-muted',
        ghost: 'bg-transparent text-fg-secondary hover:bg-muted hover:text-fg',
        soft: 'bg-muted text-fg hover:bg-border-soft',
        danger: 'bg-danger text-white hover:brightness-110',
        link: 'bg-transparent text-brand underline-offset-4 hover:underline px-0',
      },
      size: {
        xs: 'h-7 px-2.5 text-xs rounded-lg',
        sm: 'h-9 px-3 text-sm',
        md: 'h-11 px-5 text-sm',
        lg: 'h-12 px-6 text-base',
        xl: 'h-14 px-8 text-base rounded-2xl',
        icon: 'h-10 w-10 p-0',
        'icon-sm': 'h-9 w-9 p-0',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export const Button = forwardRef(function Button(
  { className, variant, size, asChild, loading, children, ...props }, ref,
) {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)}
      disabled={loading || props.disabled} {...props}>
      {loading && (
        <span className="inline-block h-4 w-4 rounded-full border-2 border-current border-r-transparent animate-spin" />
      )}
      {children}
    </Comp>
  )
})

export { buttonVariants }
