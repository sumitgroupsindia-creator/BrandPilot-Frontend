import { Toaster as HotToaster, toast } from 'react-hot-toast'

export function Toaster() {
  return (
    <HotToaster
      position="top-center"
      toastOptions={{
        duration: 3500,
        style: {
          background: 'rgb(var(--bg-surface))',
          color: 'rgb(var(--fg-primary))',
          border: '1px solid rgb(var(--border-soft))',
          borderRadius: '14px',
          padding: '10px 14px',
          fontSize: '14px',
          fontWeight: 600,
          boxShadow: '0 10px 30px rgba(15,23,42,0.12)',
        },
        success: { iconTheme: { primary: 'rgb(var(--success))', secondary: '#fff' } },
        error: { iconTheme: { primary: 'rgb(var(--danger))', secondary: '#fff' } },
      }}
    />
  )
}

export { toast }
