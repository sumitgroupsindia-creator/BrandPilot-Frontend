import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Sparkles, Wand2, Plus, ArrowRight, Search, TrendingUp,
  Flame, Heart, Crown, Calendar, ChevronRight, Image as ImageIcon,
} from 'lucide-react'
import api from '../../services/api'
import { useAuth } from '../../auth/AuthContext'
import { Button } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { Badge, Chip } from '../../ui/Badge'
import { SkeletonGrid, Skeleton } from '../../ui/Skeleton'
import { EmptyState } from '../../ui/EmptyState'

const CATEGORY_PRESETS = [
  { key: 'trending', label: 'Trending', icon: TrendingUp, tone: 'from-pink-500 to-rose-500' },
  { key: 'popular', label: 'Popular', icon: Flame, tone: 'from-orange-500 to-amber-500' },
  { key: 'festival', label: 'Festival', icon: Calendar, tone: 'from-fuchsia-500 to-purple-500' },
  { key: 'business', label: 'Business', icon: ImageIcon, tone: 'from-indigo-500 to-blue-500' },
  { key: 'political', label: 'Political', icon: Crown, tone: 'from-rose-500 to-red-500' },
  { key: 'birthday', label: 'Birthday', icon: Heart, tone: 'from-pink-500 to-violet-500' },
  { key: 'wedding', label: 'Wedding', icon: Heart, tone: 'from-rose-400 to-pink-600' },
  { key: 'education', label: 'Education', icon: Sparkles, tone: 'from-cyan-500 to-blue-500' },
  { key: 'social', label: 'Social Media', icon: Sparkles, tone: 'from-violet-500 to-purple-600' },
  { key: 'restaurant', label: 'Restaurant', icon: Flame, tone: 'from-amber-500 to-orange-600' },
  { key: 'healthcare', label: 'Healthcare', icon: Heart, tone: 'from-emerald-500 to-teal-500' },
  { key: 'tech', label: 'Technology', icon: Sparkles, tone: 'from-slate-700 to-slate-900' },
  { key: 'sports', label: 'Sports', icon: TrendingUp, tone: 'from-lime-500 to-emerald-600' },
  { key: 'fashion', label: 'Fashion', icon: Sparkles, tone: 'from-rose-500 to-fuchsia-600' },
]

export default function HomeScreen() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [home, setHome] = useState(null)
  const [festivals, setFestivals] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const [h, f] = await Promise.all([
          api.content.getHomeData().catch(() => null),
          api.content.getFestivals('1').catch(() => null),
        ])
        if (cancelled) return
        setHome(h?.data || h)
        setFestivals(f?.data || [])
      } finally { if (!cancelled) setLoading(false) }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const banners = home?.banner || home?.banners || []
  const stories = home?.story || home?.stories || []

  return (
    <div className="flex flex-col gap-8">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl"
      >
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 opacity-30"
          style={{ backgroundImage: 'radial-gradient(at 80% 20%, rgba(255,255,255,0.45), transparent 40%)' }} />
        <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-6 p-6 md:p-10 text-white">
          <div className="flex flex-col gap-4">
            <Badge className="self-start bg-white/20 text-white backdrop-blur">
              <Sparkles size={12} /> AI Studio · New
            </Badge>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-[1.05]">
              Hi {user?.name?.split(' ')[0] || 'Creator'} — let's ship<br className="hidden md:block" /> something amazing today.
            </h1>
            <p className="text-base md:text-lg text-white/85 max-w-xl">
              Search 10,000+ premium templates, or generate a poster from a prompt with our AI Studio.
            </p>
            <div className="flex flex-wrap gap-3 mt-2">
              <Button variant="secondary" className="bg-white text-slate-900 hover:bg-white/90"
                onClick={() => navigate('/editor/new')}>
                <Plus size={16} /> New design
              </Button>
              <Button variant="outline" className="text-white border-white/40 hover:bg-white/10"
                onClick={() => navigate('/templates')}>
                <Wand2 size={16} /> Browse templates
              </Button>
            </div>
          </div>

          {/* AI prompt box */}
          <Card className="bg-white/15 backdrop-blur-xl border-white/20 text-white p-5 self-end">
            <div className="flex items-center gap-2 text-sm font-semibold mb-2">
              <Wand2 size={16} /> Text to poster
            </div>
            <p className="text-xs text-white/75 mb-3">Describe your design and BrandPilot AI will generate options.</p>
            <div className="flex gap-2">
              <input
                placeholder="e.g. Diwali sale 50% off"
                className="flex-1 h-11 rounded-xl bg-white/15 border border-white/20 text-sm text-white placeholder:text-white/60 px-3 focus:outline-none focus:bg-white/25"
              />
              <Button variant="primary" className="bg-white text-brand-600 hover:bg-white/90" onClick={() => navigate('/editor/new')}>
                <Sparkles size={14} />
              </Button>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['Diwali sale', 'New product', 'Birthday', 'Wedding invite'].map((p) => (
                <button key={p} className="text-[11px] px-2 py-1 rounded-full bg-white/15 hover:bg-white/25">
                  {p}
                </button>
              ))}
            </div>
          </Card>
        </div>
      </motion.section>

      {/* Quick actions */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <QuickAction icon={Plus} label="New design" desc="Blank canvas" onClick={() => navigate('/editor/new')} tone="from-orange-500 to-pink-500" />
        <QuickAction icon={Wand2} label="AI generate" desc="From prompt" onClick={() => navigate('/editor/new')} tone="from-violet-500 to-fuchsia-500" />
        <QuickAction icon={ImageIcon} label="Upload image" desc="Edit existing" onClick={() => navigate('/editor/new')} tone="from-cyan-500 to-blue-500" />
        <QuickAction icon={Crown} label="Go Premium" desc="Unlock all" onClick={() => navigate('/subscription')} tone="from-amber-500 to-yellow-500" />
      </section>

      {/* Categories scroller */}
      <section className="flex flex-col gap-3">
        <SectionHeader title="Categories" />
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
          {CATEGORY_PRESETS.map(({ key, label, icon: Icon, tone }) => (
            <Link key={key} to={`/templates?cat=${key}`}
              className="shrink-0 flex flex-col items-center gap-2 w-[88px] group">
              <div className={`grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${tone} text-white shadow-[0_10px_25px_rgba(15,23,42,0.12)] group-hover:scale-[1.06] transition-transform`}>
                <Icon size={22} />
              </div>
              <span className="text-xs font-semibold text-fg-secondary text-center">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Stories */}
      {stories.length > 0 && (
        <section className="flex flex-col gap-3">
          <SectionHeader title="Stories" />
          <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
            {stories.slice(0, 12).map((s) => (
              <Link key={s.id} to={`/poster/${s.id}`}
                className="shrink-0 w-[120px] aspect-[9/16] rounded-2xl overflow-hidden relative group">
                <img src={s.image || s.thumb} alt={s.name || 'Story'}
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2 right-2 text-white text-xs font-semibold truncate">{s.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured banners */}
      {banners.length > 0 && (
        <section className="flex flex-col gap-3">
          <SectionHeader title="Featured" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {banners.slice(0, 3).map((b, i) => (
              <Card key={b.id || i} className="overflow-hidden p-0 group cursor-pointer">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={b.image || b.url || b} alt="banner"
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Festivals */}
      <section className="flex flex-col gap-3">
        <SectionHeader title="Festival posters" to="/templates?cat=festival" />
        {loading ? <SkeletonGrid count={8} /> : festivals.length === 0 ? (
          <EmptyState icon={Calendar} title="No festivals yet" description="Check back soon for upcoming festival templates." />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {festivals.slice(0, 10).map((f) => (
              <TemplateTile key={f.id} item={f} to={`/festival/${f.id}`} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function SectionHeader({ title, to }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-xl font-extrabold tracking-tight">{title}</h2>
      {to && (
        <Link to={to} className="inline-flex items-center gap-1 text-sm font-semibold text-brand">
          See all <ChevronRight size={14} />
        </Link>
      )}
    </div>
  )
}

function QuickAction({ icon: Icon, label, desc, onClick, tone }) {
  return (
    <button onClick={onClick}
      className="group relative overflow-hidden rounded-2xl border border-border-soft bg-surface p-4 text-left hover:border-border-strong transition-all hover:-translate-y-0.5">
      <div className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${tone} text-white shadow-[0_6px_18px_rgba(15,23,42,0.15)] mb-3`}>
        <Icon size={18} />
      </div>
      <div className="font-bold text-sm">{label}</div>
      <div className="text-xs text-fg-muted mt-0.5">{desc}</div>
    </button>
  )
}

export function TemplateTile({ item, to }) {
  return (
    <Link to={to} state={{ poster: item }}
      className="group relative aspect-square overflow-hidden rounded-2xl border border-border-soft bg-muted">
      {item.image
        ? <img src={item.image} alt={item.name || 'Template'}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
        : <div className="absolute inset-0 grid place-items-center text-fg-muted text-xs">No preview</div>}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-white text-xs font-semibold truncate">{item.name || item.title || `Item ${item.id}`}</span>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-brand">
          <ArrowRight size={14} />
        </span>
      </div>
      {item.is_premium ? (
        <Badge variant="premium" className="absolute top-2 left-2">
          <Crown size={10} /> Pro
        </Badge>
      ) : null}
    </Link>
  )
}
