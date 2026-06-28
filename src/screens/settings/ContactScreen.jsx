import { useState } from 'react'
import { Mail, Phone, MessageCircle } from 'lucide-react'
import { Card } from '../../ui/Card'
import { Field, Input, Textarea } from '../../ui/Input'
import { Button } from '../../ui/Button'
import { toast } from '../../ui/Toaster'
import api from '../../services/api'
import { useAuth } from '../../auth/AuthContext'

export default function ContactScreen() {
  const { user } = useAuth()
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', message: '' })
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault(); setBusy(true)
    try {
      await api.app.contactUs({ userId: user?.id, ...form })
      toast.success('Message sent!')
      setForm({ ...form, message: '' })
    } catch (e) { toast.error(e?.message || 'Failed') }
    finally { setBusy(false) }
  }

  return (
    <div className="max-w-3xl flex flex-col gap-6">
      <header>
        <h1 className="text-2xl md:text-3xl font-black tracking-tight">Contact us</h1>
        <p className="text-fg-muted mt-1">We usually reply within 24 hours.</p>
      </header>

      <div className="grid md:grid-cols-3 gap-3">
        <Info icon={Mail} label="Email" value="support@sumitgroups.com" />
        <Info icon={Phone} label="Phone" value="+91 90000 00000" />
        <Info icon={MessageCircle} label="WhatsApp" value="+91 90000 00000" />
      </div>

      <Card className="p-6">
        <form onSubmit={submit} className="grid gap-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Your name"><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></Field>
            <Field label="Email"><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></Field>
          </div>
          <Field label="Message"><Textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required /></Field>
          <Button type="submit" variant="gradient" loading={busy} className="justify-self-start">Send message</Button>
        </form>
      </Card>
    </div>
  )
}

function Info({ icon: Icon, label, value }) {
  return (
    <Card className="p-4 flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-muted text-fg-secondary"><Icon size={18} /></div>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-fg-muted uppercase tracking-wider font-semibold">{label}</div>
        <div className="text-sm font-bold truncate">{value}</div>
      </div>
    </Card>
  )
}
