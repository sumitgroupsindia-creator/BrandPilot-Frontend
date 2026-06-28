import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import api from '../../services/api'
import { useAuth } from '../../auth/AuthContext'

export default function AddBusinessScreen() {
  const { id } = useParams()
  const isEdit = !!id
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(location?.state?.business || {
    userId: user?.id, name: '', owner: '', phone: '', email: '',
    website: '', address: '', businessCategoryId: '',
  })
  const [logo, setLogo] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    api.business.getBusinessCategories()
      .then((r) => setCategories(r?.data || []))
      .catch(() => {})
  }, [])

  function update(k, v) { setForm((f) => ({ ...f, [k]: v })) }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true); setError('')
    try {
      const payload = { ...form, userId: user?.id }
      if (isEdit) await api.business.updateBusiness(payload, logo)
      else await api.business.addBusiness(payload, logo)
      navigate('/business')
    } catch (err) {
      setError(err.message)
    } finally { setSaving(false) }
  }

  return (
    <div className="screen">
      <h1>{isEdit ? 'Edit business' : 'Add business'}</h1>
      <form className="card" onSubmit={handleSubmit} style={{ display: 'grid', gap: 12, maxWidth: 640 }}>
        <div className="field"><label>Name</label>
          <input className="input" value={form.name || ''} onChange={(e) => update('name', e.target.value)} required /></div>
        <div className="field"><label>Owner</label>
          <input className="input" value={form.owner || ''} onChange={(e) => update('owner', e.target.value)} /></div>
        <div className="field"><label>Phone</label>
          <input className="input" value={form.phone || ''} onChange={(e) => update('phone', e.target.value)} /></div>
        <div className="field"><label>Email</label>
          <input className="input" type="email" value={form.email || ''} onChange={(e) => update('email', e.target.value)} /></div>
        <div className="field"><label>Website</label>
          <input className="input" value={form.website || ''} onChange={(e) => update('website', e.target.value)} /></div>
        <div className="field"><label>Address</label>
          <textarea className="textarea" value={form.address || ''} onChange={(e) => update('address', e.target.value)} /></div>
        <div className="field"><label>Category</label>
          <select className="select" value={form.businessCategoryId || ''} onChange={(e) => update('businessCategoryId', e.target.value)}>
            <option value="">Select category</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select></div>
        <div className="field"><label>Logo</label>
          <input className="input" type="file" accept="image/*" onChange={(e) => setLogo(e.target.files?.[0])} /></div>

        {error && <div className="error-box">{error}</div>}
        <button className="btn full" type="submit" disabled={saving}>
          {saving ? 'Saving...' : isEdit ? 'Update business' : 'Save business'}
        </button>
      </form>
    </div>
  )
}
