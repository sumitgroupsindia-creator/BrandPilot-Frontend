import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles, Globe } from 'lucide-react'
import { useAuth } from '../../auth/AuthContext'
import { Button } from '../../ui/Button'
import { Input, Field } from '../../ui/Input'
import { toast } from '../../ui/Toaster'

export default function LoginScreen() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await login(email, password)
      toast.success('Welcome back!')
      navigate('/home', { replace: true })
    } catch (err) {
      toast.error(err?.message || 'Login failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="relative min-h-dvh w-full grid lg:grid-cols-2 overflow-hidden">
      {/* Brand side */}
      <div className="hidden lg:flex relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(at 20% 30%, rgba(255,255,255,0.4), transparent 40%), radial-gradient(at 70% 80%, rgba(255,255,255,0.35), transparent 40%)',
          }} />

        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <Link to="/" className="flex items-center gap-3">
            <img src="/brand/logo.svg" alt="BrandPilot" className="h-12 w-12 rounded-2xl ring-1 ring-white/30 shadow-[0_10px_30px_rgba(0,0,0,0.25)]" />
            <div className="flex flex-col leading-tight">
              <span className="text-xl font-black">BrandPilot</span>
              <span className="text-xs uppercase tracking-[0.2em] opacity-80">Design Studio</span>
            </div>
          </Link>

          <div>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <Sparkles size={36} className="mb-4" />
              <h2 className="text-4xl font-black leading-tight mb-3 max-w-md">
                Design like a pro,<br />ship in seconds.
              </h2>
              <p className="text-lg text-white/85 max-w-md">
                10,000+ premium templates. Pro-grade editor. AI tools. One workspace for your entire brand.
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[['10K+', 'Templates'], ['180+', 'Festivals'], ['50K+', 'Creators']].map(([v, l]) => (
                <div key={l} className="rounded-2xl bg-white/10 backdrop-blur-md p-4 border border-white/10">
                  <div className="text-2xl font-black">{v}</div>
                  <div className="text-xs uppercase tracking-wider opacity-80 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs opacity-70">© BrandPilot Studio · Designed in India</p>
        </div>
      </div>

      {/* Form side */}
      <div className="relative flex items-center justify-center p-6 sm:p-10 bg-app safe-top safe-bottom">
        <div className="absolute inset-0 gradient-mesh opacity-60 lg:opacity-100" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <img src="/brand/logo.svg" alt="BrandPilot" className="h-12 w-12 rounded-2xl shadow-[0_10px_30px_rgba(249,115,22,0.45)]" />
            <div className="flex flex-col leading-tight">
              <span className="text-xl font-black">BrandPilot</span>
              <span className="text-xs uppercase tracking-[0.2em] text-fg-muted">Design Studio</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">Welcome back</h1>
          <p className="text-fg-muted mb-8">Sign in to continue designing.</p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <button className="h-12 inline-flex items-center justify-center gap-2 rounded-xl border border-border-soft bg-surface text-sm font-semibold hover:border-border-strong">
              <Globe size={16} /> Google
            </button>
            <button className="h-12 inline-flex items-center justify-center gap-2 rounded-xl border border-border-soft bg-surface text-sm font-semibold hover:border-border-strong">
              <Sparkles size={16} /> Apple
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-border-soft" />
            <span className="text-xs uppercase tracking-widest text-fg-muted">or with email</span>
            <div className="h-px flex-1 bg-border-soft" />
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Field label="Email">
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                required leftIcon={<Mail size={16} />} placeholder="you@brand.com" />
            </Field>
            <Field label="Password">
              <Input type={showPass ? 'text' : 'password'} value={password}
                onChange={(e) => setPassword(e.target.value)} required minLength={4}
                leftIcon={<Lock size={16} />}
                rightIcon={
                  <button type="button" onClick={() => setShowPass((v) => !v)} className="text-fg-muted hover:text-fg">
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                }
                placeholder="••••••••" />
            </Field>

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2 text-fg-muted">
                <input type="checkbox" className="accent-brand" /> Remember me
              </label>
              <Link to="/forgot-password" className="text-brand font-semibold">Forgot?</Link>
            </div>

            <Button type="submit" variant="gradient" size="xl" loading={loading}>
              Sign in <ArrowRight size={16} />
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-fg-muted">
            New to BrandPilot? <Link to="/register" className="text-brand font-semibold">Create account</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
