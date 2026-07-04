import { useEffect, useState } from 'react'
import { Film, Play, Search, Sparkles, Wand2, LoaderCircle, RefreshCw } from 'lucide-react'
import api from '../../services/api'
import { Card } from '../../ui/Card'
import { EmptyState } from '../../ui/EmptyState'
import { CenterSpinner } from '../../ui/Spinner'
import { Input } from '../../ui/Input'
import { Button } from '../../ui/Button'
import { toast } from '../../ui/Toaster'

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

  const [imagePrompt, setImagePrompt] = useState('A cinematic Indian festival celebration scene with lights, depth, and vibrant colors')
  const [motionPrompt, setMotionPrompt] = useState('Slow cinematic camera push-in with soft parallax movement and natural ambient motion')
  const [uploadedImageFile, setUploadedImageFile] = useState(null)
  const [uploadedImagePreview, setUploadedImagePreview] = useState('')
  const [duration, setDuration] = useState(5)

  const [generatedImageUrl, setGeneratedImageUrl] = useState('')
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState('')
  const [taskId, setTaskId] = useState('')
  const [taskStatus, setTaskStatus] = useState('idle')

  const [generatingImage, setGeneratingImage] = useState(false)
  const [generatingVideo, setGeneratingVideo] = useState(false)
  const [checkingStatus, setCheckingStatus] = useState(false)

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

  useEffect(() => {
    if (!taskId) return undefined
    if (!['pending', 'IN_QUEUE', 'IN_PROGRESS', 'UNKNOWN'].includes(taskStatus)) return undefined

    const pollStatus = async () => {
      try {
        const response = await api.ai.getVideoStatus(taskId)
        const status = response?.status || 'UNKNOWN'
        setTaskStatus(status)

        if (status === 'COMPLETED' && response?.videoUrl) {
          setGeneratedVideoUrl(response.videoUrl)
          toast.success('Video is ready')
        }

        if (status === 'FAILED' || status === 'CANCELLED') {
          toast.error(`Video generation ${status.toLowerCase()}`)
        }
      } catch (error) {
        console.error('Status polling failed:', error)
      }
    }

    pollStatus()
    const intervalId = setInterval(pollStatus, 4000)
    return () => clearInterval(intervalId)
  }, [taskId, taskStatus])

  const handleGenerateImage = async () => {
    const trimmedPrompt = imagePrompt.trim()
    if (!trimmedPrompt) {
      toast.error('Image prompt is required')
      return
    }

    setGeneratingImage(true)
    try {
      const response = await api.ai.generateImage(trimmedPrompt)
      const imageUrl = response?.imageUrl
      if (!imageUrl) {
        throw new Error('Image URL not received from server')
      }

      setGeneratedImageUrl(imageUrl)
      toast.success('Image generated successfully')
    } catch (error) {
      toast.error(error?.message || 'Failed to generate image')
    } finally {
      setGeneratingImage(false)
    }
  }

  const handleGenerateVideo = async () => {
    const prompt = motionPrompt.trim()
    const imageUrl = generatedImageUrl

    if (!uploadedImageFile && !imageUrl) {
      toast.error('Please upload an image or generate one first')
      return
    }

    if (!prompt) {
      toast.error('Motion prompt is required')
      return
    }

    setGeneratingVideo(true)
    try {
      const response = await api.ai.generateVideo({
        imageFile: uploadedImageFile,
        imageUrl,
        prompt,
        duration,
      })
      if (!response?.taskId) {
        throw new Error('Task ID not received from server')
      }

      setTaskId(response.taskId)
      setTaskStatus(response.status || 'pending')
      setGeneratedVideoUrl('')
      toast.success('Video generation started')
    } catch (error) {
      toast.error(error?.message || 'Failed to queue video generation')
    } finally {
      setGeneratingVideo(false)
    }
  }

  const handleImageFileChange = (event) => {
    const file = event.target.files?.[0] || null
    setUploadedImageFile(file)

    if (!file) {
      setUploadedImagePreview('')
      return
    }

    const previewUrl = URL.createObjectURL(file)
    setUploadedImagePreview(previewUrl)
  }

  useEffect(() => {
    return () => {
      if (uploadedImagePreview) {
        URL.revokeObjectURL(uploadedImagePreview)
      }
    }
  }, [uploadedImagePreview])

  const handleCheckStatus = async () => {
    if (!taskId) {
      toast.error('No active task to check')
      return
    }

    setCheckingStatus(true)
    try {
      const response = await api.ai.getVideoStatus(taskId)
      const status = response?.status || 'UNKNOWN'
      setTaskStatus(status)
      if (status === 'COMPLETED' && response?.videoUrl) {
        setGeneratedVideoUrl(response.videoUrl)
        toast.success('Video is ready')
      }
    } catch (error) {
      toast.error(error?.message || 'Failed to fetch task status')
    } finally {
      setCheckingStatus(false)
    }
  }

  const filtered = videos.filter((video) => {
    const text = `${video.name || ''} ${video.title || ''}`.toLowerCase()
    return text.includes(query.toLowerCase())
  })

  return (
    <div className="flex flex-col gap-5">
      <Card className="p-5 md:p-6">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl md:text-2xl font-black tracking-tight flex items-center gap-2">
              <Sparkles size={22} className="text-brand" /> AI Video Generator
            </h2>
            <p className="text-sm text-fg-muted mt-1">Generate image first, then create a Kling video from that image or your own image URL.</p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-[0.15em] text-fg-muted">Image Prompt</label>
            <textarea
              value={imagePrompt}
              onChange={(event) => setImagePrompt(event.target.value)}
              rows={3}
              className="w-full rounded-xl border border-border-soft bg-surface px-3 py-2 text-sm outline-none focus:border-brand"
              placeholder="Describe the image you want to generate"
            />
            <Button onClick={handleGenerateImage} loading={generatingImage} className="w-full sm:w-auto">
              <Wand2 size={16} /> Generate Image
            </Button>

            <label className="block text-xs font-bold uppercase tracking-[0.15em] text-fg-muted pt-2">Upload Image</label>
            <Input
              type="file"
              accept="image/*"
              onChange={handleImageFileChange}
            />
            <p className="text-xs text-fg-muted">Image upload selected ho to wahi use hoga, otherwise generated image automatically use hogi.</p>

            <label className="block text-xs font-bold uppercase tracking-[0.15em] text-fg-muted">Motion Prompt</label>
            <textarea
              value={motionPrompt}
              onChange={(event) => setMotionPrompt(event.target.value)}
              rows={3}
              className="w-full rounded-xl border border-border-soft bg-surface px-3 py-2 text-sm outline-none focus:border-brand"
              placeholder="Describe camera movement and animation style"
            />

            <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
              <select
                value={duration}
                onChange={(event) => setDuration(Number(event.target.value))}
                className="h-11 rounded-xl border border-border-soft bg-surface px-3 text-sm font-semibold"
              >
                <option value={5}>5 seconds</option>
                <option value={10}>10 seconds</option>
              </select>
              <Button onClick={handleGenerateVideo} loading={generatingVideo} className="sm:flex-1">
                <Film size={16} /> Generate Video
              </Button>
              <Button variant="outline" onClick={handleCheckStatus} loading={checkingStatus}>
                <RefreshCw size={16} /> Check Status
              </Button>
            </div>

            {taskId ? (
              <div className="rounded-xl border border-border-soft bg-muted/50 px-3 py-2 text-xs">
                <div><span className="font-bold">Task ID:</span> {taskId}</div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="font-bold">Status:</span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-surface px-2 py-0.5 font-semibold">
                    {['pending', 'IN_QUEUE', 'IN_PROGRESS'].includes(taskStatus) ? <LoaderCircle size={13} className="animate-spin" /> : null}
                    {taskStatus}
                  </span>
                </div>
              </div>
            ) : null}
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-fg-muted mb-2">Generated Image</p>
              <div className="aspect-video rounded-xl border border-border-soft bg-muted overflow-hidden">
                {uploadedImagePreview || generatedImageUrl ? (
                  <img src={uploadedImagePreview || generatedImageUrl} alt="Generated visual" className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full grid place-items-center text-sm text-fg-muted">No generated image yet</div>
                )}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-fg-muted mb-2">Generated Video</p>
              <div className="aspect-video rounded-xl border border-border-soft bg-muted overflow-hidden">
                {generatedVideoUrl ? (
                  <video src={generatedVideoUrl} controls className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full grid place-items-center text-sm text-fg-muted">Video result will appear here after completion</div>
                )}
              </div>
              {generatedVideoUrl ? (
                <a href={generatedVideoUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex text-xs font-semibold text-brand">
                  Open video in new tab
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </Card>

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
