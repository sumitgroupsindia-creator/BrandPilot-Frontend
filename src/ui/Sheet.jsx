import * as DialogPrimitive from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '../lib/cn'

// Mobile-first bottom sheet. Slides up on mobile, side drawer on desktop.
export const Sheet = DialogPrimitive.Root
export const SheetTrigger = DialogPrimitive.Trigger

export function SheetContent({ side = 'bottom', children, className, title }) {
  const sideMap = {
    bottom: 'inset-x-0 bottom-0 rounded-t-3xl max-h-[88vh]',
    right: 'right-0 top-0 h-full w-full max-w-md rounded-l-3xl',
    left: 'left-0 top-0 h-full w-full max-w-md rounded-r-3xl',
  }
  const motionFrom = {
    bottom: { y: '100%' }, right: { x: '100%' }, left: { x: '-100%' },
  }
  return (
    <DialogPrimitive.Portal>
      <AnimatePresence>
        <DialogPrimitive.Overlay asChild>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm" />
        </DialogPrimitive.Overlay>
        <DialogPrimitive.Content asChild>
          <motion.div
            initial={motionFrom[side]} animate={{ x: 0, y: 0 }} exit={motionFrom[side]}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className={cn(
              'fixed z-50 border border-border-soft bg-surface p-5 shadow-2xl',
              sideMap[side], className,
            )}
          >
            {side === 'bottom' && (
              <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-border-strong" />
            )}
            {title && (
              <div className="mb-3 flex items-center justify-between">
                <DialogPrimitive.Title className="text-base font-bold">{title}</DialogPrimitive.Title>
                <DialogPrimitive.Close className="rounded-lg p-1 text-fg-muted hover:bg-muted hover:text-fg">
                  <X size={18} />
                </DialogPrimitive.Close>
              </div>
            )}
            {children}
          </motion.div>
        </DialogPrimitive.Content>
      </AnimatePresence>
    </DialogPrimitive.Portal>
  )
}
