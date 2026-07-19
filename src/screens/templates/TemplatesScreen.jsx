import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Sparkles, Search, SlidersHorizontal } from 'lucide-react'
import api from '../../services/api'
import { Input } from '../../ui/Input'
import { Chip } from '../../ui/Badge'
import { SkeletonGrid } from '../../ui/Skeleton'
import { EmptyState } from '../../ui/EmptyState'
import { TemplateTile } from '../home/HomeScreen'

const CATEGORIES = [
  { key: 'trending', label: 'Trending' },
  { key: 'popular', label: 'Popular' },
  { key: 'festival', label: 'Festival' },
  { key: 'business', label: 'Business' },
  { key: 'political', label: 'Political' },
  { key: 'birthday', label: 'Birthday' },
  { key: 'wedding', label: 'Wedding' },
  { key: 'education', label: 'Education' },
  { key: 'social', label: 'Social Media' },
  { key: 'restaurant', label: 'Restaurant' },
  { key: 'healthcare', label: 'Healthcare' },
  { key: 'sports', label: 'Sports' },
  { key: 'fashion', label: 'Fashion' },
]

const RATIOS = [
  { key: '1', label: '1:1 Square' },
  { key: '2', label: '4:5 Portrait' },
  { key: '3', label: '16:9 Landscape' },
  { key: 'story', label: '9:16 Story' },
]

export default function TemplatesScreen() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') || 'trending'
  const ratio = params.get('ratio') || '1'
  const [search, setSearch] = useState(params.get('q') || '')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    // Map preset → API call (festivals/categories backed by BrandPilot API)
    const fetcher = cat === 'festival'
      ? api.content.getFestivals('1')
      : api.content.getCategories('1')
    fetcher
      .then((r) => { if (!cancelled) setItems(r?.data || []) })
      .catch(() => { if (!cancelled) setItems([]) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [cat])

  function pick(k, v) {
    const next = new URLSearchParams(params)
    next.set(k, v)
    setParams(next, { replace: true })
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Hero search */}
      <div className="relative overflow-hidden rounded-3xl gradient-card p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight">Template library</h1>
            <p className="text-fg-muted mt-1 max-w-md">Discover 10,000+ professional designs across every industry.</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-xl bg-brand text-brand-fg px-4 py-2.5 font-semibold text-sm shadow-[0_8px_24px_rgba(249,115,22,0.35)]">
            <Sparkles size={14} /> AI suggest
          </button>
        </div>

        <div className="mt-5 max-w-2xl">
          <Input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for festival, occasion, mood…"
            leftIcon={<Search size={16} />} />
        </div>
      </div>

      {/* Category chips */}
      <div className="-mx-4 md:mx-0 px-4 md:px-0 overflow-x-auto no-scrollbar">
        <div className="inline-flex gap-2">
          {CATEGORIES.map(({ key, label }) => (
            <Chip key={key} active={cat === key} onClick={() => pick('cat', key)}>
              {label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Filter toolbar */}
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-fg-muted" />
          <span className="text-sm font-semibold text-fg-muted">Ratio:</span>
          <div className="inline-flex gap-1.5">
            {RATIOS.map((r) => (
              <Chip key={r.key} active={ratio === r.key} onClick={() => pick('ratio', r.key)}>
                {r.label}
              </Chip>
            ))}
          </div>
        </div>
        <div className="text-sm text-fg-muted hidden sm:block">{loading ? 'Loading…' : `${items.length} results`}</div>
      </div>

      {/* Grid */}
      {loading ? <SkeletonGrid count={15} /> : items.length === 0 ? (
        <EmptyState icon={Search} title="No templates found" description="Try a different category or check back later." />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {items.map((item) => (
            <TemplateTile key={item.id} item={item}
              to={cat === 'festival' ? `/festival/${item.id}` : `/category/${item.id}`} />
          ))}
        </div>
      )}
    </div>
  )
}
