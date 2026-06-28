import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function SplashScreen() {
  const navigate = useNavigate()
  useEffect(() => {
    const t = setTimeout(() => navigate('/intro', { replace: true }), 1400)
    return () => clearTimeout(t)
  }, [navigate])

  return (
    <div className="relative grid h-dvh w-full place-items-center overflow-hidden">
      <div className="absolute inset-0 gradient-mesh" />
      <div className="absolute inset-0 bg-app/40" />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="relative flex flex-col items-center gap-5 text-center px-6"
      >
        <motion.img
          src="/brand/logo.svg"
          alt="BrandPilot"
          initial={{ rotate: -8, y: 10, opacity: 0 }}
          animate={{ rotate: 0, y: 0, opacity: 1 }}
          transition={{ delay: 0.15, type: 'spring' }}
          className="h-28 w-28 rounded-[2rem] shadow-[0_30px_60px_rgba(249,115,22,0.45)]"
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col gap-1"
        >
          <h1 className="text-4xl font-black tracking-tight">BrandPilot</h1>
          <p className="text-sm text-fg-muted">Your daily design co-pilot</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          className="flex gap-1.5 mt-4"
        >
          {[0, 1, 2].map((i) => (
            <motion.span key={i}
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15 }}
              className="h-2 w-2 rounded-full bg-brand" />
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}
