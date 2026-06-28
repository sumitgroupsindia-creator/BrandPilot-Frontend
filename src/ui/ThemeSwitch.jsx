import { useTheme } from '../lib/ThemeProvider'
import { Moon, Sun, Monitor } from 'lucide-react'
import { cn } from '../lib/cn'

const options = [
  { value: 'light', icon: Sun, label: 'Light' },
  { value: 'dark', icon: Moon, label: 'Dark' },
  { value: 'system', icon: Monitor, label: 'System' },
]

export function ThemeSwitch({ compact }) {
  const { theme, setTheme } = useTheme()
  return (
    <div className={cn(
      'inline-flex rounded-full border border-border-soft bg-surface p-1',
      compact && 'p-0.5',
    )}>
      {options.map(({ value, icon: Icon, label }) => (
        <button key={value}
          onClick={() => setTheme(value)}
          title={label}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors',
            compact && 'px-2 py-1',
            theme === value
              ? 'bg-brand text-brand-fg shadow'
              : 'text-fg-muted hover:text-fg',
          )}>
          <Icon size={14} />
          {!compact && <span>{label}</span>}
        </button>
      ))}
    </div>
  )
}
