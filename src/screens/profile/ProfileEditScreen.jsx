import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'
import api from '../../services/api'
import { Card } from '../../ui/Card'
import { Field, Input, Textarea } from '../../ui/Input'
import { Button } from '../../ui/Button'
import { toast } from '../../ui/Toaster'

export default function ProfileEditScreen() {
  const { user, setUser } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    mobile: user?.mobile || user?.phone || '',
    address: user?.address || '',
  })
  const [saving, setSaving] = useState(false)

  async function save(e) {
    e.preventDefault()
    setSaving(true)
    try {
      const r = await api.profile.update(user.id, form)
      const updated = r?.data || { ...user, ...form }
      setUser(updated)
      toast.success('Profile updated')
      nav('/profile')
    } catch (e) { toast.error(e?.message || 'Update failed') }
    finally { setSaving(false) }
  }

  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <header>
        <h1 className="text-2xl md:text-3xl font-black tracking-tight">Edit profile</h1>
        <p className="text-fg-muted mt-1">Update your public profile information.</p>
      </header>
      <Card className="p-6">
        <form onSubmit={save} className="grid gap-4">
          <Field label="Full name"><Input value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} required /></Field>
          <Field label="Email"><Input type="email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} required /></Field>
          <Field label="Mobile"><Input value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })} /></Field>
          <Field label="Address"><Textarea value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })} /></Field>
          <div className="flex gap-2 justify-end mt-2">
            <Button type="button" variant="ghost" onClick={() => nav(-1)}>Cancel</Button>
            <Button type="submit" variant="gradient" loading={saving}>Save changes</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
