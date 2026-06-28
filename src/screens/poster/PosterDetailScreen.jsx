import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Crown, Heart, Share2, Wand2 } from 'lucide-react'
import { Badge } from '../../ui/Badge'
import { Button } from '../../ui/Button'
import { Card } from '../../ui/Card'

export default function PosterDetailScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const [poster, setPoster] = useState(location?.state?.poster || null)

  useEffect(() => {
    if (!poster) setPoster({ id, image: '', title: `Poster ${id}` })
  }, [id, poster])

  if (!poster) return null

  return (
    <div className="flex flex-col gap-6">
      <button onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-fg-muted hover:text-fg w-fit">
        <ArrowLeft size={16} /> Back
      </button>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
          className="relative overflow-hidden rounded-3xl bg-muted aspect-square lg:aspect-auto lg:min-h-[520px] grid place-items-center">
          <div className="absolute inset-0 gradient-mesh opacity-50" />
          {poster.image
            ? <img src={poster.image} alt={poster.title} className="relative max-w-full max-h-full object-contain shadow-2xl rounded-xl" />
            : <div className="relative text-fg-muted">No preview</div>}
        </motion.div>

        <div className="flex flex-col gap-5">
          <div>
            {poster.is_premium ? <Badge variant="premium" className="mb-2"><Crown size={10} /> Premium</Badge> : null}
            <h1 className="text-3xl font-black tracking-tight">{poster.title || `Poster ${id}`}</h1>
            <p className="text-fg-muted mt-1">Open in the editor to add your business, change text, and export.</p>
          </div>

          <Card className="p-5">
            <div className="grid grid-cols-3 gap-3 text-center">
              <Stat label="Format" value="PNG" />
              <Stat label="Size" value="1080×1080" />
              <Stat label="DPI" value="300" />
            </div>
          </Card>

          <div className="grid gap-3">
            <Button variant="gradient" size="xl"
              onClick={() => navigate(`/editor/${id}`, { state: { poster } })}>
              <Wand2 size={16} /> Edit this poster
            </Button>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="soft"><Heart size={16} /> Save</Button>
              <Button variant="soft"><Share2 size={16} /> Share</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div>
      <div className="text-base font-extrabold">{value}</div>
      <div className="text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
    </div>
  )
}
