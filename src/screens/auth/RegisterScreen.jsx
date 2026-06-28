import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Mail, Phone, Lock, ArrowRight } from 'lucide-react'
import { useAuth } from '../../auth/AuthContext'
import { Button } from '../../ui/Button'
import { Input, Field } from '../../ui/Input'
import { toast } from '../../ui/Toaster'

export default function RegisterScreen() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '' })
  const [loading, setLoading] = useState(false)

  function update(k, v) { setForm((f) => ({ ...f, [k]: v })) }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await register(form)
      toast.success('Account created! Sign in to continue.')
      navigate('/login', { replace: true })
    } catch (err) { toast.error(err?.message || 'Registration failed') }
    finally { setLoading(false) }
  }

  return (
    <div className="relative min-h-dvh w-full grid place-items-center p-6 safe-top safe-bottom overflow-hidden">
      <div className="absolute inset-0 gradient-mesh" />
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-hero text-white font-black shadow-[0_10px_30px_rgba(249,115,22,0.45)]">BP</div>
          <span className="text-xl font-black">BrandPilot</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">Create your account</h1>
        <p className="text-fg-muted mb-8">Free forever for personal use. No credit card required.</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field label="Full name">
            <Input value={form.name} onChange={(e) => update('name', e.target.value)} required
              leftIcon={<User size={16} />} placeholder="Your full name" />
          </Field>
          <Field label="Email">
            <Input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} required
              leftIcon={<Mail size={16} />} placeholder="you@brand.com" />
          </Field>
          <Field label="Mobile">
            <Input value={form.mobile} onChange={(e) => update('mobile', e.target.value)} required
              leftIcon={<Phone size={16} />} placeholder="+91" />
          </Field>
          <Field label="Password" hint="Use at least 6 characters">
            <Input type="password" value={form.password} onChange={(e) => update('password', e.target.value)} required
              minLength={6} leftIcon={<Lock size={16} />} placeholder="••••••••" />
          </Field>

          <Button type="submit" variant="gradient" size="xl" loading={loading}>
            Create account <ArrowRight size={16} />
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-fg-muted">
          Already have an account? <Link to="/login" className="text-brand font-semibold">Sign in</Link>
        </p>
      </motion.div>
    </div>
  )
}
