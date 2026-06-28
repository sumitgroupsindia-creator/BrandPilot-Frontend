import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/api'
import { useAuth } from '../../auth/AuthContext'

export default function CreateVCardScreen() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    userId: user?.id, name: '', designation: '', phone: '', email: '',
    address: '', website: '', whatsapp: '', facebook: '', instagram: '',
  })
  const [image, setImage] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  function update(k, v) { setForm((f) => ({ ...f, [k]: v })) }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true); setError('')
    try {
      await api.vcard.createVCard({ ...form, userId: user?.id }, image)
      navigate('/vcard')
    } catch (err) { setError(err.message) }
    finally { setSaving(false) }
  }

  return (
    <div className="screen">
      <h1>Create VCard</h1>
      <form className="card" onSubmit={handleSubmit} style={{ display: 'grid', gap: 12, maxWidth: 640 }}>
        {[
          ['name', 'Name'], ['designation', 'Designation'], ['phone', 'Phone'],
          ['email', 'Email'], ['address', 'Address'], ['website', 'Website'],
          ['whatsapp', 'WhatsApp'], ['facebook', 'Facebook'], ['instagram', 'Instagram'],
        ].map(([k, label]) => (
          <div className="field" key={k}>
            <label>{label}</label>
            <input className="input" value={form[k] || ''} onChange={(e) => update(k, e.target.value)} />
          </div>
        ))}
        <div className="field">
          <label>Profile image</label>
          <input className="input" type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0])} />
        </div>
        {error && <div className="error-box">{error}</div>}
        <button className="btn full" type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Create VCard'}
        </button>
      </form>
    </div>
  )
}
