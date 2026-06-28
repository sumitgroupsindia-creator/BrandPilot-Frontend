import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

export default function CustomCategoryScreen() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.content.getCustomCategories('1')
      .then((r) => setItems(r?.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="spinner" />
  if (error) return <div className="error-box">{error}</div>

  return (
    <div className="screen">
      <h1>Custom categories</h1>
      <div className="grid">
        {items.map((c) => (
          <Link key={c.id} to={`/custom/${c.id}`} className="tile">
            {c.image && <img src={c.image} alt={c.name} />}
            <strong>{c.name}</strong>
          </Link>
        ))}
        {items.length === 0 && <div className="empty">No custom categories</div>}
      </div>
    </div>
  )
}
