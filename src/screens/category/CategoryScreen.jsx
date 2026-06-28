import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../../services/api'
import { Chip } from '../../ui/Badge'
import { SkeletonGrid } from '../../ui/Skeleton'
import { EmptyState } from '../../ui/EmptyState'
import { TemplateTile } from '../home/HomeScreen'
import { Search } from 'lucide-react'

const RATIOS = [
  { key: '1', label: '1:1' },
  { key: '2', label: '4:5' },
  { key: '3', label: '16:9' },
]

export default function CategoryScreen() {
  const { id } = useParams()
  const [posts, setPosts] = useState([])
  const [ratio, setRatio] = useState('1')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    api.content.getPosts(id, '1', ratio, '1')
      .then((r) => { if (!cancelled) setPosts(r?.data || []) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [id, ratio])

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight">Posters</h1>
          <p className="text-fg-muted mt-1">Tap any design to open the pro editor.</p>
        </div>
        <div className="inline-flex gap-1.5">
          {RATIOS.map((r) => (
            <Chip key={r.key} active={ratio === r.key} onClick={() => setRatio(r.key)}>{r.label}</Chip>
          ))}
        </div>
      </header>
      {loading ? <SkeletonGrid count={15} />
        : posts.length === 0 ? <EmptyState icon={Search} title="No posters in this ratio" />
        : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {posts.map((p) => <TemplateTile key={p.id} item={p} to={`/poster/${p.id}`} />)}
          </div>
        )}
    </div>
  )
}
