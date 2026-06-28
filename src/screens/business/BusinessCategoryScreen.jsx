import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

export default function BusinessCategoryScreen() {
  const [cats, setCats] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.business.getBusinessCategories()
      .then((r) => setCats(r?.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="spinner" />
  if (error) return <div className="error-box">{error}</div>

  return (
    <div className="screen">
      <h1>Business categories</h1>
      <div className="grid">
        {cats.map((c) => (
          <Link key={c.id} to={`/business-category/${c.id}`} className="tile">
            {c.image && <img src={c.image} alt={c.name} />}
            <strong>{c.name}</strong>
          </Link>
        ))}
        {cats.length === 0 && <div className="empty">No categories</div>}
      </div>
    </div>
  )
}
