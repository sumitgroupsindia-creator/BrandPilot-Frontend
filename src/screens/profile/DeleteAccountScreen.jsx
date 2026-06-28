import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle } from 'lucide-react'
import { useAuth } from '../../auth/AuthContext'
import api from '../../services/api'
import { Card } from '../../ui/Card'
import { Field, Input, Textarea } from '../../ui/Input'
import { Button } from '../../ui/Button'
import { toast } from '../../ui/Toaster'

export default function DeleteAccountScreen() {
  const { user, logout } = useAuth()
  const nav = useNavigate()
  const [reason, setReason] = useState('')
  const [confirm, setConfirm] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (confirm !== 'DELETE') { toast.error('Type DELETE to confirm'); return }
    setBusy(true)
    try {
      await api.profile.deleteAccount(user.id, reason)
      toast.success('Account deleted')
      logout(); nav('/login', { replace: true })
    } catch (e) { toast.error(e?.message || 'Failed') }
    finally { setBusy(false) }
  }

  return (
    <div className="max-w-md flex flex-col gap-6">
      <Card className="p-5 border-danger/30 bg-danger/5 flex gap-3">
        <AlertTriangle className="text-danger shrink-0 mt-0.5" size={20} />
        <div>
          <h2 className="text-base font-bold text-danger">Delete your account</h2>
          <p className="text-sm text-fg-secondary mt-1">This is permanent. Your designs, brand kit, subscriptions, and history will be erased.</p>
        </div>
      </Card>
      <Card className="p-6">
        <form onSubmit={submit} className="grid gap-4">
          <Field label="Reason (optional)">
            <Textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Help us improve" />
          </Field>
          <Field label='Type "DELETE" to confirm'>
            <Input value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
          </Field>
          <Button type="submit" variant="danger" loading={busy}>Delete my account permanently</Button>
        </form>
      </Card>
    </div>
  )
}
