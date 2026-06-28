import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

export default function ProductListScreen() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.product.getProducts()
      .then((r) => setItems(r?.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="spinner" />
  if (error) return <div className="error-box">{error}</div>

  return (
    <div className="screen">
      <h1>Marketplace</h1>
      <div className="grid">
        {items.map((p) => (
          <Link key={p.id} to={`/products/${p.id}`} state={{ product: p }} className="tile">
            <img src={p.image} alt={p.name} />
            <strong>{p.name}</strong>
            {p.price && <small>₹{p.price}</small>}
          </Link>
        ))}
        {items.length === 0 && <div className="empty">No products</div>}
      </div>
    </div>
  )
}
