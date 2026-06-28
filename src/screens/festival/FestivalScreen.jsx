import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import { SkeletonGrid } from '../../ui/Skeleton'
import { EmptyState } from '../../ui/EmptyState'
import { TemplateTile } from '../home/HomeScreen'
import { LayoutGrid } from 'lucide-react'

export default function FestivalScreen() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.content.getFestivals('1')
      .then((r) => setItems(r?.data || []))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight">Festivals</h1>
          <p className="text-fg-muted mt-1">Curated festival creatives, updated daily.</p>
        </div>
      </header>
      {loading ? <SkeletonGrid count={10} />
        : items.length === 0 ? <EmptyState icon={LayoutGrid} title="No festivals yet" />
        : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {items.map((f) => <TemplateTile key={f.id} item={f} to={`/festival/${f.id}`} />)}
          </div>
        )}
    </div>
  )
}
