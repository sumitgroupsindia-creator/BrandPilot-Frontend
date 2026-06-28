import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

export default function NewsListScreen() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.content.getNews('1')
      .then((r) => setItems(r?.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="spinner" />
  if (error) return <div className="error-box">{error}</div>

  return (
    <div className="screen">
      <h1>News</h1>
      <div className="grid">
        {items.map((n) => (
          <Link key={n.id} to={`/news/${n.id}`} state={{ news: n }} className="tile">
            {n.image && <img src={n.image} alt={n.title} />}
            <strong>{n.title}</strong>
          </Link>
        ))}
        {items.length === 0 && <div className="empty">No news</div>}
      </div>
    </div>
  )
}
