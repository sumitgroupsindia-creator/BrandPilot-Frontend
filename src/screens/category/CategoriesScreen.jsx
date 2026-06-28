import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import { SkeletonGrid } from '../../ui/Skeleton'
import { TemplateTile } from '../home/HomeScreen'

export default function CategoriesScreen() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    api.content.getCategories('1').then((r) => setItems(r?.data || [])).finally(() => setLoading(false))
  }, [])
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl md:text-3xl font-black tracking-tight">All categories</h1>
        <p className="text-fg-muted mt-1">Browse every collection.</p>
      </header>
      {loading ? <SkeletonGrid count={12} /> : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {items.map((c) => <TemplateTile key={c.id} item={c} to={`/category/${c.id}`} />)}
        </div>
      )}
    </div>
  )
}
