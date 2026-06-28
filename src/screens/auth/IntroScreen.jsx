import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, Wand2, TrendingUp, ArrowRight } from 'lucide-react'
import { Button } from '../../ui/Button'

const slides = [
  {
    icon: Sparkles,
    title: 'Premium templates for every occasion',
    desc: 'Festival, business, social, and political poster libraries crafted by designers, updated daily.',
    bg: 'from-orange-500 via-pink-500 to-purple-600',
  },
  {
    icon: Wand2,
    title: 'Pro-grade editor in your pocket',
    desc: 'Drag, resize, mask, gradient, AI background removal — built for thumbs and mice alike.',
    bg: 'from-cyan-500 via-blue-500 to-indigo-600',
  },
  {
    icon: TrendingUp,
    title: 'Grow your brand with smart tools',
    desc: 'Brand kits, VCards, marketplace and referrals — your business toolkit in one place.',
    bg: 'from-emerald-500 via-teal-500 to-cyan-600',
  },
]

export default function IntroScreen() {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const current = slides[step]
  const last = step === slides.length - 1
  const Icon = current.icon

  function next() {
    if (last) navigate('/login', { replace: true })
    else setStep(step + 1)
  }

  return (
    <div className="relative min-h-dvh w-full flex flex-col safe-top safe-bottom">
      <div className="absolute inset-0 gradient-mesh" />

      <div className="relative flex justify-end p-4">
        <Link to="/login" className="text-sm font-semibold text-fg-muted hover:text-fg px-3 py-2">Skip</Link>
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center px-6 max-w-md mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center gap-6"
          >
            <div className={`grid h-40 w-40 place-items-center rounded-[2.5rem] bg-gradient-to-br ${current.bg} text-white shadow-[0_30px_70px_rgba(15,23,42,0.25)]`}>
              <Icon size={64} strokeWidth={1.5} />
            </div>
            <h1 className="text-3xl font-black tracking-tight leading-tight">{current.title}</h1>
            <p className="text-base text-fg-muted leading-relaxed">{current.desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative px-6 pb-8 max-w-md mx-auto w-full">
        <div className="flex justify-center gap-2 mb-6">
          {slides.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => setStep(i)}
              animate={{ width: i === step ? 32 : 8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className={`h-2 rounded-full ${i === step ? 'bg-brand' : 'bg-border-strong'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <Button variant="gradient" size="xl" className="w-full" onClick={next}>
          {last ? 'Get started' : 'Next'}
          <ArrowRight size={18} />
        </Button>
        <p className="mt-4 text-center text-sm text-fg-muted">
          Already on board? <Link to="/login" className="text-brand font-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
