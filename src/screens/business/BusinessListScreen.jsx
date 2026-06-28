import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../../services/api'
import { useAuth } from '../../auth/AuthContext'

export default function BusinessListScreen() {
  const { user, activeBusiness, setActiveBusiness } = useAuth()
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function load() {
    if (!user?.id) { setLoading(false); return }
    try {
      setLoading(true)
      const r = await api.business.getBusinesses(user.id)
      setItems(r?.data || [])
    } catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [user?.id])

  async function makeDefault(biz) {
    try {
      await api.business.setDefaultBusiness(user.id, biz.id)
      setActiveBusiness(biz)
      load()
    } catch (e) { alert(e.message) }
  }

  async function remove(biz) {
    if (!window.confirm(`Delete ${biz.name}?`)) return
    try {
      await api.business.deleteBusiness(biz.id)
      if (activeBusiness?.id === biz.id) setActiveBusiness(null)
      load()
    } catch (e) { alert(e.message) }
  }

  return (
    <div className="screen">
      <div className="row between">
        <h1>My businesses</h1>
        <button className="btn" onClick={() => navigate('/business/add')}>+ Add business</button>
      </div>

      {loading ? <div className="spinner" />
        : error ? <div className="error-box">{error}</div>
        : items.length === 0 ? <div className="empty">No business yet. Add one to auto-fill posters.</div>
        : (
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
            {items.map((b) => (
              <article key={b.id} className="card">
                <div className="row">
                  {b.logo && <img src={b.logo} alt={b.name} style={{ width: 56, height: 56, borderRadius: 10, objectFit: 'cover' }} />}
                  <div>
                    <strong>{b.name}</strong>
                    {(activeBusiness?.id === b.id) && <small style={{ color: '#0f766e', display: 'block' }}>Default</small>}
                  </div>
                </div>
                <p className="muted" style={{ marginTop: 8 }}>{b.phone}</p>
                <p className="muted" style={{ margin: 0 }}>{b.address}</p>
                <div className="row" style={{ marginTop: 10 }}>
                  <button className="btn ghost" onClick={() => makeDefault(b)}>Set default</button>
                  <Link className="btn ghost" to={`/business/edit/${b.id}`} state={{ business: b }}>Edit</Link>
                  <button className="btn danger" onClick={() => remove(b)}>Delete</button>
                </div>
              </article>
            ))}
          </div>
        )}
    </div>
  )
}
