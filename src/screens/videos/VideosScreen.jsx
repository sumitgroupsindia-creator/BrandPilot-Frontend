import { useEffect, useState } from 'react'
import { Film, Play, Search } from 'lucide-react'
import api from '../../services/api'
import { Card } from '../../ui/Card'
import { EmptyState } from '../../ui/EmptyState'
import { CenterSpinner } from '../../ui/Spinner'
import { Input } from '../../ui/Input'

const VIDEO_TYPES = [
  { id: 'festival', label: 'Festival' },
  { id: 'business', label: 'Business' },
  { id: 'custom', label: 'Custom' },
]

export default function VideosScreen() {
  const [type, setType] = useState('festival')
  const [query, setQuery] = useState('')
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    api.app.getVideos('', type)
      .then((response) => {
        if (cancelled) return
        const data = response?.data || response?.videos || response || []
        setVideos(Array.isArray(data) ? data : [])
      })
      .catch(() => setVideos([]))
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [type])

  const filtered = videos.filter((video) => {
    const text = `${video.name || ''} ${video.title || ''}`.toLowerCase()
    return text.includes(query.toLowerCase())
  })

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight">Videos</h1>
          <p className="text-sm text-fg-muted mt-1">Video creatives from the SG Digital Poster catalog.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
          <div className="relative sm:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-fg-muted" />
            <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search videos" className="pl-9" />
          </div>
          <div className="flex rounded-xl border border-border-soft bg-surface p-1">
            {VIDEO_TYPES.map((item) => (
              <button
                key={item.id}
                onClick={() => setType(item.id)}
                className={`h-9 rounded-lg px-3 text-xs font-bold transition-colors ${type === item.id ? 'bg-brand text-white' : 'text-fg-muted hover:text-fg'}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? <CenterSpinner /> : filtered.length === 0 ? (
        <EmptyState icon={Film} title="No videos found" description="Video templates will appear here when they are available." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((video, index) => (
            <Card key={video.id || index} className="p-0 overflow-hidden group">
              <div className="relative aspect-video bg-muted overflow-hidden">
                {video.image || video.thumb || video.thumbnail ? (
                  <img src={video.image || video.thumb || video.thumbnail} alt={video.name || video.title || 'Video'} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : null}
                <div className="absolute inset-0 grid place-items-center bg-black/20">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-brand shadow-lg">
                    <Play size={20} fill="currentColor" />
                  </span>
                </div>
              </div>
              <div className="p-3">
                <div className="font-bold truncate">{video.name || video.title || 'Video creative'}</div>
                {video.video || video.url ? (
                  <a href={video.video || video.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex text-xs font-semibold text-brand">Open video</a>
                ) : null}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
