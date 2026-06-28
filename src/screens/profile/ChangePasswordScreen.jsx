import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { useAuth } from '../../auth/AuthContext'
import api from '../../services/api'
import { Card } from '../../ui/Card'
import { Field, Input } from '../../ui/Input'
import { Button } from '../../ui/Button'
import { toast } from '../../ui/Toaster'

export default function ChangePasswordScreen() {
  const { user } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ oldPassword: '', newPassword: '', confirm: '' })
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (form.newPassword !== form.confirm) { toast.error('Passwords do not match'); return }
    setBusy(true)
    try {
      await api.profile.changePassword(user.id, form.oldPassword, form.newPassword)
      toast.success('Password updated')
      nav('/profile')
    } catch (e) { toast.error(e?.message || 'Failed') }
    finally { setBusy(false) }
  }

  return (
    <div className="max-w-md flex flex-col gap-6">
      <header>
        <h1 className="text-2xl md:text-3xl font-black tracking-tight">Change password</h1>
        <p className="text-fg-muted mt-1">Use a strong unique password — at least 8 characters.</p>
      </header>
      <Card className="p-6">
        <form onSubmit={submit} className="grid gap-4">
          <Field label="Current password">
            <Input type="password" value={form.oldPassword}
              onChange={(e) => setForm({ ...form, oldPassword: e.target.value })}
              leftIcon={<Lock size={16} />} required />
          </Field>
          <Field label="New password">
            <Input type="password" value={form.newPassword}
              onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
              leftIcon={<Lock size={16} />} required minLength={8} />
          </Field>
          <Field label="Confirm new password">
            <Input type="password" value={form.confirm}
              onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              leftIcon={<Lock size={16} />} required minLength={8} />
          </Field>
          <Button type="submit" variant="gradient" loading={busy}>Update password</Button>
        </form>
      </Card>
    </div>
  )
}
