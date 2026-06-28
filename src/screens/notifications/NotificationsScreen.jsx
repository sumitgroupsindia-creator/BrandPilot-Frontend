import { Bell, Calendar, Gift, Sparkles, MessageSquare } from 'lucide-react'
import { Card } from '../../ui/Card'
import { EmptyState } from '../../ui/EmptyState'

const ITEMS = [
  { icon: Sparkles, tone: 'from-orange-500 to-pink-500', title: 'New: AI Studio is live', desc: 'Generate posters from text prompts. Try it today.', time: 'Just now' },
  { icon: Calendar, tone: 'from-violet-500 to-fuchsia-500', title: 'Diwali templates added', desc: '120 fresh festival creatives in your library.', time: '2h ago' },
  { icon: Gift, tone: 'from-emerald-500 to-teal-500', title: 'Referral bonus ₹100', desc: 'Your friend just upgraded to Premium.', time: 'Yesterday' },
  { icon: MessageSquare, tone: 'from-blue-500 to-cyan-500', title: 'Reply on your enquiry', desc: 'The seller responded to your product enquiry.', time: '2d ago' },
]

export default function NotificationsScreen() {
  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight">Notifications</h1>
          <p className="text-fg-muted mt-1">Updates, festival reminders, and account activity.</p>
        </div>
        <button className="text-sm font-semibold text-brand">Mark all read</button>
      </header>

      {ITEMS.length === 0 ? (
        <EmptyState icon={Bell} title="You're all caught up" description="No new notifications right now." />
      ) : (
        <Card className="divide-y divide-border-soft p-0 overflow-hidden">
          {ITEMS.map((n, i) => {
            const Icon = n.icon
            return (
              <div key={i} className="flex items-start gap-3 p-4 hover:bg-muted/60 transition-colors">
                <div className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${n.tone} text-white shrink-0`}>
                  <Icon size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold">{n.title}</h3>
                    <span className="text-[11px] text-fg-muted shrink-0">{n.time}</span>
                  </div>
                  <p className="text-sm text-fg-muted mt-0.5">{n.desc}</p>
                </div>
              </div>
            )
          })}
        </Card>
      )}
    </div>
  )
}
