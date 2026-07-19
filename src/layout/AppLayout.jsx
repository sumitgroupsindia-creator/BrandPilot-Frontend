import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Home, LayoutGrid, Sparkles, FolderOpen, User, Search, Bell,
  Briefcase, CreditCard, Gift, Settings, ChevronLeft, ChevronRight,
  Plus, Palette, ImageIcon, Film, BookOpen, Languages,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { Button } from '../ui/Button'
import { ThemeSwitch } from '../ui/ThemeSwitch'
import { Badge } from '../ui/Badge'
import { cn } from '../lib/cn'

const SIDEBAR_KEY = 'brandpilot-sidebar-collapsed'

const primaryNav = [
  { to: '/home', icon: Home, label: 'Home' },
  { to: '/templates', icon: LayoutGrid, label: 'Templates' },
  { to: '/editor/new', icon: Sparkles, label: 'Create', accent: true },
  { to: '/projects', icon: FolderOpen, label: 'Projects' },
  { to: '/profile', icon: User, label: 'Profile' },
]

const workspaceNav = [
  { to: '/home', icon: Home, label: 'Home' },
  { to: '/templates', icon: LayoutGrid, label: 'Templates' },
  { to: '/projects', icon: FolderOpen, label: 'Projects' },
  { to: '/brand-kit', icon: Palette, label: 'Brand Kit' },
  { to: '/business', icon: Briefcase, label: 'Business' },
  { to: '/vcard', icon: ImageIcon, label: 'VCards' },
  { to: '/products', icon: Briefcase, label: 'Marketplace' },
  { to: '/stories', icon: BookOpen, label: 'Stories' },
  { to: '/ai-studio', icon: Sparkles, label: 'AI Studio' },
]

const accountNav = [
  { to: '/subscription', icon: CreditCard, label: 'Subscription' },
  { to: '/referral', icon: Gift, label: 'Referral' },
  { to: '/language', icon: Languages, label: 'Language' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export default function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [collapsed, setCollapsed] = useState(() => {
    try { return localStorage.getItem(SIDEBAR_KEY) === '1' } catch { return false }
  })

  useEffect(() => {
    try { localStorage.setItem(SIDEBAR_KEY, collapsed ? '1' : '0') } catch { /* noop */ }
  }, [collapsed])

  const isEditor = location.pathname.startsWith('/editor/')

  // Editor renders full-bleed
  if (isEditor) {
    return (
      <div className="h-dvh w-full bg-app text-fg">
        <Outlet />
      </div>
    )
  }

  return (
    <div className="flex h-dvh w-full bg-app text-fg overflow-hidden">
      {/* Desktop sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 76 : 260 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="hidden md:flex shrink-0 flex-col border-r border-border-soft bg-surface/60 backdrop-blur-xl safe-top safe-left"
      >
        <div className={cn('flex items-center gap-3 px-4 py-5', collapsed && 'justify-center px-2')}>
          <img
            src="/brand/logo.svg"
            alt="BrandPilot"
            className="h-10 w-10 rounded-2xl shadow-[0_8px_24px_rgba(249,115,22,0.45)]"
          />
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-base font-extrabold tracking-tight">BrandPilot</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-fg-muted">Design Studio</span>
            </div>
          )}
        </div>

        <div className={cn('px-3', collapsed && 'px-2')}>
          <Button variant="gradient" className="w-full" size={collapsed ? 'icon' : 'md'}
            onClick={() => navigate('/editor/new')}>
            <Plus size={16} />
            {!collapsed && <span>Create design</span>}
          </Button>
        </div>

        <nav className="mt-5 flex-1 overflow-y-auto px-2 no-scrollbar">
          <NavGroup title="Workspace" items={workspaceNav} collapsed={collapsed} />
          <NavGroup title="Account" items={accountNav} collapsed={collapsed} />
        </nav>

        <div className={cn('border-t border-border-soft p-3 flex flex-col gap-3', collapsed && 'items-center')}>
          {!collapsed && <ThemeSwitch />}
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-muted text-fg-secondary hover:text-fg text-xs font-semibold w-full"
          >
            {collapsed ? <ChevronRight size={14} /> : <><ChevronLeft size={14} /> Collapse</>}
          </button>
        </div>
      </motion.aside>

      {/* Main column */}
      <div className="flex flex-1 min-w-0 flex-col">
        {/* Top bar */}
        <header className="glass sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-border-soft px-4 md:px-6 h-16 safe-top">
          <div className="flex items-center gap-3 min-w-0">
            <img src="/brand/logo.svg" alt="BrandPilot" className="md:hidden h-9 w-9 rounded-xl" />
            <h1 className="hidden sm:block text-lg font-extrabold tracking-tight truncate">
              {pageTitle(location.pathname)}
            </h1>
          </div>

          <div className="flex-1 max-w-md hidden sm:block">
            <button onClick={() => navigate('/search')}
              className="group w-full h-10 rounded-xl border border-border-soft bg-surface hover:border-border-strong transition-colors flex items-center gap-2 px-3 text-sm text-fg-muted">
              <Search size={16} />
              <span className="flex-1 text-left">Search templates, festivals, products…</span>
              <kbd className="hidden lg:inline rounded-md border border-border-soft bg-muted px-1.5 py-0.5 text-[10px] font-semibold">⌘ K</kbd>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => navigate('/search')}
              className="sm:hidden grid h-10 w-10 place-items-center rounded-xl bg-muted text-fg-secondary"><Search size={18} /></button>
            <button onClick={() => navigate('/notifications')}
              className="relative grid h-10 w-10 place-items-center rounded-xl bg-muted text-fg-secondary hover:text-fg">
              <Bell size={18} />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-brand ring-2 ring-surface" />
            </button>
            <div className="md:hidden"><ThemeSwitch compact /></div>
            <button onClick={() => navigate('/profile')}
              className="flex items-center gap-2 rounded-xl px-2 py-1 hover:bg-muted">
              <div className="grid h-9 w-9 place-items-center rounded-full gradient-hero text-white text-sm font-extrabold">
                {(user?.name || 'B')[0].toUpperCase()}
              </div>
              <div className="hidden lg:flex flex-col items-start leading-tight">
                <span className="text-sm font-bold">{user?.name || 'BrandPilot user'}</span>
                <span className="text-[11px] text-fg-muted">{user?.email}</span>
              </div>
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 min-h-0 overflow-y-auto safe-left safe-right pb-[88px] md:pb-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="px-4 md:px-6 py-5 md:py-7 max-w-[1400px] mx-auto"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed inset-x-0 bottom-0 z-30 glass border-t border-border-soft safe-bottom">
        <div className="mx-auto max-w-md grid grid-cols-5 gap-1 px-2 pt-2 pb-1">
          {primaryNav.map(({ to, icon: Icon, label, accent }) => (
            <NavLink key={to} to={to} end={to === '/home'}
              className={({ isActive }) => cn(
                'group flex flex-col items-center justify-center gap-1 py-1.5 rounded-2xl transition-colors',
                isActive ? 'text-brand' : 'text-fg-muted',
              )}>
              {accent ? (
                <span className="grid h-11 w-11 place-items-center rounded-2xl gradient-hero text-white shadow-[0_10px_28px_rgba(236,72,153,0.45)] -mt-3">
                  <Icon size={20} />
                </span>
              ) : (
                <Icon size={20} />
              )}
              <span className={cn('text-[10px] font-semibold', accent && 'mt-0.5')}>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}

function NavGroup({ title, items, collapsed }) {
  return (
    <div className="mb-4">
      {!collapsed && (
        <p className="px-2 mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-fg-muted">{title}</p>
      )}
      <div className="flex flex-col gap-0.5">
        {items.map(({ to, icon: Icon, label, badge }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) => cn(
              'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors',
              collapsed && 'justify-center px-2',
              isActive
                ? 'bg-brand/10 text-brand'
                : 'text-fg-secondary hover:bg-muted hover:text-fg',
            )}>
            {({ isActive }) => (
              <>
                {isActive && !collapsed && (
                  <motion.span layoutId="nav-active"
                    className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-brand" />
                )}
                <Icon size={18} />
                {!collapsed && <span className="flex-1 truncate">{label}</span>}
                {!collapsed && badge && <Badge variant="brand">{badge}</Badge>}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  )
}

function pageTitle(path) {
  if (path.startsWith('/home')) return 'Home'
  if (path.startsWith('/templates')) return 'Templates'
  if (path.startsWith('/festival')) return 'Festivals'
  if (path.startsWith('/category')) return 'Category'
  if (path.startsWith('/custom')) return 'Custom Category'
  if (path.startsWith('/business-cat')) return 'Business Categories'
  if (path.startsWith('/business')) return 'Business'
  if (path.startsWith('/vcard')) return 'VCards'
  if (path.startsWith('/products')) return 'Marketplace'
  if (path.startsWith('/subscription')) return 'Subscription'
  if (path.startsWith('/referral')) return 'Referral'
  if (path.startsWith('/profile')) return 'Profile'
  if (path.startsWith('/settings')) return 'Settings'
  if (path.startsWith('/projects') || path.startsWith('/downloads')) return 'Projects'
  if (path.startsWith('/search')) return 'Search'
  if (path.startsWith('/news')) return 'News'
  if (path.startsWith('/stories')) return 'Stories'
  if (path.startsWith('/ai-studio') || path.startsWith('/videos')) return 'AI Studio'
  if (path.startsWith('/language')) return 'Language'
  if (path.startsWith('/brand-kit')) return 'Brand Kit'
  if (path.startsWith('/notifications')) return 'Notifications'
  return 'BrandPilot'
}
