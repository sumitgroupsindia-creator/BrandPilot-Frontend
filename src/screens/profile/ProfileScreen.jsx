import { Link, useNavigate } from 'react-router-dom'
import { Crown, CreditCard, Briefcase, Bell, Globe, Settings, Shield, LogOut, Gift, ChevronRight } from 'lucide-react'
import { useAuth } from '../../auth/AuthContext'
import { Card } from '../../ui/Card'
import { Badge } from '../../ui/Badge'
import { Button } from '../../ui/Button'

export default function ProfileScreen() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  const isPro = user?.subscription === 'pro'

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      {/* Profile header */}
      <Card className="relative overflow-hidden p-0">
        <div className="h-32 gradient-hero" />
        <div className="p-5 -mt-12">
          <div className="grid h-24 w-24 place-items-center rounded-2xl bg-white text-brand text-3xl font-black border-4 border-surface shadow-xl">
            {(user?.name || 'B')[0].toUpperCase()}
          </div>
          <div className="mt-3 flex items-start justify-between gap-3 flex-wrap">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black">{user?.name || 'BrandPilot user'}</h2>
                {isPro && <Badge variant="premium"><Crown size={10} /> Pro</Badge>}
              </div>
              <p className="text-sm text-fg-muted mt-0.5">{user?.email}</p>
              <p className="text-sm text-fg-muted">{user?.mobile || user?.phone || ''}</p>
            </div>
            <Link to="/profile/edit"><Button variant="soft" size="sm">Edit profile</Button></Link>
          </div>
        </div>
      </Card>

      {/* Premium banner */}
      {!isPro && (
        <Card className="overflow-hidden p-0 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white border-0">
          <div className="p-5 flex items-center gap-4 flex-wrap">
            <Crown size={32} />
            <div className="flex-1">
              <h3 className="text-lg font-black">Unlock BrandPilot Premium</h3>
              <p className="text-sm opacity-90">10,000+ premium templates, no watermark, AI tools and more.</p>
            </div>
            <Link to="/subscription">
              <Button variant="primary" className="bg-white text-amber-700 hover:bg-white/90">Upgrade</Button>
            </Link>
          </div>
        </Card>
      )}

      <Section title="Account">
        <Row to="/business" icon={Briefcase} label="My business" desc="Manage business profiles & brand kit" />
        <Row to="/subscription" icon={CreditCard} label="Subscription & billing" desc="Plans, invoices, payment methods" />
        <Row to="/referral" icon={Gift} label="Referral & earnings" desc="Invite friends, earn credit" />
      </Section>

      <Section title="Preferences">
        <Row to="/notifications" icon={Bell} label="Notifications" desc="Email, push, festival reminders" />
        <Row to="/settings" icon={Globe} label="Language & region" desc="Choose your interface language" />
        <Row to="/settings" icon={Settings} label="App settings" desc="Theme, defaults, downloads" />
      </Section>

      <Section title="Privacy & security">
        <Row to="/profile/change-password" icon={Shield} label="Change password" desc="Update your password" />
        <Row to="/privacy" icon={Shield} label="Privacy policy" desc="How we handle your data" />
        <Row to="/profile/delete" icon={Shield} label="Delete account" desc="Permanently remove your account" danger />
      </Section>

      <Button variant="soft" className="self-start" onClick={handleLogout}>
        <LogOut size={16} /> Sign out
      </Button>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-fg-muted px-1">{title}</h3>
      <Card className="divide-y divide-border-soft p-0 overflow-hidden">{children}</Card>
    </div>
  )
}

function Row({ to, icon: Icon, label, desc, danger }) {
  return (
    <Link to={to}
      className="flex items-center gap-4 p-4 hover:bg-muted/60 transition-colors">
      <div className={`grid h-10 w-10 place-items-center rounded-xl ${danger ? 'bg-danger/10 text-danger' : 'bg-muted text-fg-secondary'}`}>
        <Icon size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <div className={`text-sm font-bold ${danger ? 'text-danger' : ''}`}>{label}</div>
        <div className="text-xs text-fg-muted truncate">{desc}</div>
      </div>
      <ChevronRight size={16} className="text-fg-muted" />
    </Link>
  )
}
