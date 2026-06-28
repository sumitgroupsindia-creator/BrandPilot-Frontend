import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, ArrowRight } from 'lucide-react'
import api from '../../services/api'
import { Button } from '../../ui/Button'
import { Input, Field } from '../../ui/Input'
import { toast } from '../../ui/Toaster'

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await api.auth.forgotPassword(email)
      setSent(true)
      toast.success('Check your email for reset instructions')
    } catch (err) { toast.error(err?.message || 'Request failed') }
    finally { setLoading(false) }
  }

  return (
    <div className="relative min-h-dvh grid place-items-center p-6 safe-top safe-bottom overflow-hidden">
      <div className="absolute inset-0 gradient-mesh" />
      <motion.div
        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <h1 className="text-3xl font-black mb-2">Reset your password</h1>
        <p className="text-fg-muted mb-8">We'll send a magic reset link to your email.</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field label="Email">
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
              leftIcon={<Mail size={16} />} placeholder="you@brand.com" />
          </Field>
          <Button type="submit" variant="gradient" size="xl" loading={loading}>
            Send reset link <ArrowRight size={16} />
          </Button>
          {sent && (
            <div className="rounded-xl bg-success/10 text-success px-4 py-3 text-sm font-semibold text-center">
              Check your inbox.
            </div>
          )}
        </form>

        <p className="mt-8 text-center text-sm text-fg-muted">
          Remembered it? <Link to="/login" className="text-brand font-semibold">Back to sign in</Link>
        </p>
      </motion.div>
    </div>
  )
}
