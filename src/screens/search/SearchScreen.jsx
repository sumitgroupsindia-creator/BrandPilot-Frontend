import { useEffect, useRef, useState } from 'react'
import { Search as SearchIcon, Sparkles, X } from 'lucide-react'
import api from '../../services/api'
import { Input } from '../../ui/Input'
import { SkeletonGrid } from '../../ui/Skeleton'
import { EmptyState } from '../../ui/EmptyState'
import { TemplateTile } from '../home/HomeScreen'
import { Chip } from '../../ui/Badge'

const SUGGESTIONS = ['Diwali', 'Birthday', 'Sale', 'Wedding', 'Republic Day', 'Independence Day', 'Holi', 'Eid', 'Christmas']

export default function SearchScreen() {
  const [q, setQ] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [touched, setTouched] = useState(false)
  const ref = useRef()

  useEffect(() => { ref.current?.focus() }, [])

  async function run(term) {
    setQ(term); setLoading(true); setTouched(true)
    try {
      const r = await api.content.search(term)
      setResults(r?.data || [])
    } catch { setResults([]) }
    finally { setLoading(false) }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="relative">
        <Input ref={ref} value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && run(q)}
          placeholder="Search 10,000+ templates…"
          leftIcon={<SearchIcon size={18} />}
          rightIcon={q && (
            <button onClick={() => { setQ(''); setResults([]); setTouched(false) }}
              className="text-fg-muted hover:text-fg"><X size={16} /></button>
          )}
          className="h-14"
        />
      </div>

      {!touched && (
        <>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-fg-muted mb-2">Popular searches</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <Chip key={s} onClick={() => run(s)}>{s}</Chip>
              ))}
            </div>
          </div>
          <div className="rounded-2xl gradient-card p-5 flex items-center gap-3">
            <Sparkles size={20} className="text-brand" />
            <p className="text-sm text-fg-secondary">Try our AI prompt: <span className="font-semibold text-fg">"poster for Diwali sale 50% off"</span></p>
          </div>
        </>
      )}

      {loading && <SkeletonGrid count={12} />}
      {touched && !loading && results.length === 0 && (
        <EmptyState icon={SearchIcon} title="No matches" description="Try a different keyword or browse categories." />
      )}
      {touched && results.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {results.map((p) => <TemplateTile key={p.id} item={p} to={`/poster/${p.id}`} />)}
        </div>
      )}
    </div>
  )
}
