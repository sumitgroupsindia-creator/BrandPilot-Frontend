import { useState } from 'react'
import { Search, BookOpen, Sparkles, Crown, CreditCard, Image as ImageIcon } from 'lucide-react'
import { Card } from '../../ui/Card'
import { Input } from '../../ui/Input'

const TOPICS = [
  { icon: Sparkles, title: 'Getting started', desc: 'A 5-minute tour of BrandPilot.' },
  { icon: ImageIcon, title: 'Using the editor', desc: 'Templates, text, photos, exports.' },
  { icon: Crown, title: 'Premium & plans', desc: 'What you get with Pro & Team.' },
  { icon: CreditCard, title: 'Billing & invoices', desc: 'Payments, refunds, coupons.' },
  { icon: BookOpen, title: 'Brand kit', desc: 'Logos, colors, fonts for your brand.' },
  { icon: BookOpen, title: 'Account & security', desc: 'Password, devices, account control.' },
]

export default function HelpCenterScreen() {
  const [q, setQ] = useState('')
  const filtered = TOPICS.filter((t) => !q || (t.title + t.desc).toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <header className="rounded-3xl gradient-hero p-8 text-white">
        <h1 className="text-3xl md:text-4xl font-black tracking-tight">How can we help?</h1>
        <p className="opacity-90 mt-2">Browse help articles, video tutorials and FAQs.</p>
        <div className="mt-5 max-w-lg">
          <Input value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="Search the help center…" leftIcon={<Search size={16} />} className="h-12 bg-white text-slate-900 placeholder:text-slate-400 border-0" />
        </div>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((t) => {
          const Icon = t.icon
          return (
            <Card key={t.title} className="p-5 cursor-pointer hover:border-border-strong transition-colors">
              <div className="grid h-10 w-10 place-items-center rounded-xl gradient-card text-brand mb-3">
                <Icon size={18} />
              </div>
              <div className="font-bold">{t.title}</div>
              <div className="text-xs text-fg-muted mt-1">{t.desc}</div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
