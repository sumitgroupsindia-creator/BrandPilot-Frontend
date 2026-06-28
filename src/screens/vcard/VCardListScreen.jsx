import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

export default function VCardListScreen() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.vcard.getVCards()
      .then((r) => setItems(r?.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="spinner" />
  if (error) return <div className="error-box">{error}</div>

  return (
    <div className="screen">
      <div className="row between">
        <h1>VCards</h1>
        <Link to="/vcard/create" className="btn">+ Create VCard</Link>
      </div>
      <div className="grid">
        {items.map((v) => (
          <div key={v.id} className="tile">
            {v.image && <img src={v.image} alt={v.name} />}
            <strong>{v.name}</strong>
            <small>{v.phone}</small>
          </div>
        ))}
        {items.length === 0 && <div className="empty">No VCards yet</div>}
      </div>
    </div>
  )
}
