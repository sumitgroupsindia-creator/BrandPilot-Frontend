import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PlayCircle } from 'lucide-react'
import api from '../../services/api'
import { Card } from '../../ui/Card'
import { EmptyState } from '../../ui/EmptyState'
import { CenterSpinner } from '../../ui/Spinner'

export default function StoriesScreen() {
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    api.content.getStories()
      .then((response) => {
        if (cancelled) return
        const data = response?.data || response?.stories || response || []
        setStories(Array.isArray(data) ? data : [])
      })
      .catch(() => setStories([]))
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  if (loading) return <CenterSpinner />

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl md:text-3xl font-black tracking-tight">Stories</h1>
        <p className="text-sm text-fg-muted mt-1">Ready-made 9:16 story posters for quick social sharing.</p>
      </div>

      {stories.length === 0 ? (
        <EmptyState icon={PlayCircle} title="No stories found" description="Story templates will appear here when they are available." />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4">
          {stories.map((story, index) => (
            <Link key={story.id || index} to={`/poster/${story.id || index}`} state={{ poster: story }}>
              <Card className="p-0 overflow-hidden group">
                <div className="relative aspect-[9/16] bg-muted overflow-hidden">
                  {story.image || story.thumb || story.thumbnail ? (
                    <img
                      src={story.image || story.thumb || story.thumbnail}
                      alt={story.name || story.title || 'Story'}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center text-xs text-fg-muted">No preview</div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3">
                    <div className="text-white text-sm font-bold truncate">{story.name || story.title || 'Story'}</div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
