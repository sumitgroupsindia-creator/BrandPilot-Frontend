import { useState } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import api from '../../services/api'
import { useAuth } from '../../auth/AuthContext'

export default function ProductDetailScreen() {
  const { id } = useParams()
  const location = useLocation()
  const { user } = useAuth()
  const product = location?.state?.product || { id, name: `Product ${id}` }
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  function update(k, v) { setForm((f) => ({ ...f, [k]: v })) }

  async function handleEnquiry(e) {
    e.preventDefault()
    setSending(true); setError(''); setSent(false)
    try {
      await api.product.sendEnquiry({ ...form, productId: product.id, userId: user?.id })
      setSent(true)
    } catch (err) { setError(err.message) }
    finally { setSending(false) }
  }

  return (
    <div className="screen">
      <div className="card" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 320px', gap: 24 }}>
        <div>
          {product.image && <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: 12 }} />}
          <h1>{product.name}</h1>
          {product.price && <strong>₹{product.price}</strong>}
          <p className="muted" style={{ marginTop: 10 }}>{product.description || ''}</p>
        </div>
        <form onSubmit={handleEnquiry} style={{ display: 'grid', gap: 10 }}>
          <h2>Enquire now</h2>
          {['name', 'email', 'phone'].map((k) => (
            <div className="field" key={k}>
              <label>{k}</label>
              <input className="input" value={form[k]} onChange={(e) => update(k, e.target.value)} required />
            </div>
          ))}
          <div className="field">
            <label>message</label>
            <textarea className="textarea" value={form.message} onChange={(e) => update('message', e.target.value)} />
          </div>
          {sent && <div className="error-box" style={{ background: '#d1fae5', color: '#065f46' }}>Enquiry sent!</div>}
          {error && <div className="error-box">{error}</div>}
          <button className="btn full" type="submit" disabled={sending}>
            {sending ? 'Sending...' : 'Send enquiry'}
          </button>
        </form>
      </div>
    </div>
  )
}
