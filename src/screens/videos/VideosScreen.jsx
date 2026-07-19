import { useEffect, useState } from 'react'
import { BadgeIndianRupee, Clapperboard, Download, Film, Image as ImageIcon, Play, Search, Sparkles, Wand2, LoaderCircle, RefreshCw, ShieldCheck } from 'lucide-react'
import api from '../../services/api'
import { useAuth } from '../../auth/AuthContext'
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

const IMAGE_HISTORY_LIMIT = 5
const VIDEO_HISTORY_LIMIT = 2

export default function VideosScreen() {
  const { user, setUser } = useAuth()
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
  const [generatedImageAssetId, setGeneratedImageAssetId] = useState(null)
  const [generatedImageError, setGeneratedImageError] = useState('')
  const [generatedImageLoading, setGeneratedImageLoading] = useState(false)
  const [generatedImages, setGeneratedImages] = useState([])
  const [generatedImagePage, setGeneratedImagePage] = useState(1)
  const [generatedImageTotalPages, setGeneratedImageTotalPages] = useState(1)
  const [loadingGeneratedImages, setLoadingGeneratedImages] = useState(false)
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState('')
  const [generatedVideoAssetId, setGeneratedVideoAssetId] = useState(null)
  const [generatedVideos, setGeneratedVideos] = useState([])
  const [generatedVideoPage, setGeneratedVideoPage] = useState(1)
  const [generatedVideoTotalPages, setGeneratedVideoTotalPages] = useState(1)
  const [loadingGeneratedVideos, setLoadingGeneratedVideos] = useState(false)
  const [imageAiStatus, setImageAiStatus] = useState('Ready')
  const [videoAiStatus, setVideoAiStatus] = useState('Ready')
  const [taskId, setTaskId] = useState('')
  const [taskStatus, setTaskStatus] = useState('idle')
  const [creditsSpent, setCreditsSpent] = useState(0)

  const [generatingImage, setGeneratingImage] = useState(false)
  const [generatingVideo, setGeneratingVideo] = useState(false)
  const [checkingStatus, setCheckingStatus] = useState(false)
  const [loadingLastImage, setLoadingLastImage] = useState(false)
  const [activeStudioStep, setActiveStudioStep] = useState('image')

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
        const response = await api.ai.getVideoStatus(taskId, user)
        const status = response?.status || 'UNKNOWN'
        setTaskStatus(status)

        if (status === 'COMPLETED' && response?.signedUrl) {
          setGeneratedVideoUrl(response.signedUrl)
          setGeneratedVideoAssetId(response.assetId || null)
          setVideoAiStatus('Video ready')
          loadGeneratedVideos({ page: 1, silent: true })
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

  const loadGeneratedImages = async ({ page = generatedImagePage, silent = false } = {}) => {
    setLoadingGeneratedImages(true)
    try {
      const response = await api.ai.getGeneratedImages(user, { page, limit: IMAGE_HISTORY_LIMIT })
      const assets = Array.isArray(response?.assets) ? response.assets : []
      setGeneratedImages(assets)
      setGeneratedImagePage(Number(response?.page || page))
      setGeneratedImageTotalPages(Number(response?.totalPages || 1))
      if (!silent && assets.length === 0) toast.error('No generated images found yet')
      return assets
    } catch (error) {
      if (!silent) toast.error(error?.message || 'Unable to load generated images')
      return []
    } finally {
      setLoadingGeneratedImages(false)
    }
  }

  const loadGeneratedVideos = async ({ page = generatedVideoPage, silent = false } = {}) => {
    setLoadingGeneratedVideos(true)
    try {
      const response = await api.ai.getGeneratedVideos(user, { page, limit: VIDEO_HISTORY_LIMIT })
      const assets = Array.isArray(response?.assets) ? response.assets : []
      setGeneratedVideos(assets)
      setGeneratedVideoPage(Number(response?.page || page))
      setGeneratedVideoTotalPages(Number(response?.totalPages || 1))
      if (!silent && assets.length === 0) toast.error('No generated videos found yet')
      return assets
    } catch (error) {
      if (!silent) toast.error(error?.message || 'Unable to load generated videos')
      return []
    } finally {
      setLoadingGeneratedVideos(false)
    }
  }

  useEffect(() => {
    loadGeneratedImages({ page: 1, silent: true })
    loadGeneratedVideos({ page: 1, silent: true })
  }, [user?.id, user?.userId])

  const selectGeneratedImage = (asset) => {
    if (!asset?.signedUrl) return
    setUploadedImageFile(null)
    setUploadedImagePreview('')
    setGeneratedImageUrl(asset.signedUrl)
    setGeneratedImageAssetId(asset.assetId || null)
    setGeneratedImageError('')
    setGeneratedImageLoading(true)
    setImageAiStatus('Image ready')
  }

  const selectGeneratedVideo = (asset) => {
    if (!asset?.signedUrl) return
    setGeneratedVideoUrl(asset.signedUrl)
    setGeneratedVideoAssetId(asset.assetId || null)
    setVideoAiStatus('Video ready')
  }

  const handleGenerateImage = async () => {
    const trimmedPrompt = imagePrompt.trim()
    if (!trimmedPrompt) {
      toast.error('Image prompt is required')
      return
    }

    setGeneratingImage(true)
    setGeneratedImageError('')
    setGeneratedImageLoading(true)
    setImageAiStatus('Generating')
    try {
      const response = await api.ai.generateImage(trimmedPrompt, user, uploadedImageFile)
      const imageUrl = response?.signedUrl || response?.imageUrl
      if (!imageUrl) {
        throw new Error('Signed image URL not received from server')
      }

      setUploadedImageFile(null)
      setUploadedImagePreview('')
      setGeneratedImageUrl(imageUrl)
      setGeneratedImageAssetId(response?.assetId || null)
      setImageAiStatus('Image ready')
      loadGeneratedImages({ page: 1, silent: true })
      setCreditsSpent((value) => value + Number(response?.creditsCharged || 0))
      if (user?.aiCredits !== undefined && response?.creditsCharged) {
        setUser({ ...user, aiCredits: Math.max(0, Number(user.aiCredits) - Number(response.creditsCharged)) })
      }
      toast.success('Image generated successfully')
    } catch (error) {
      setGeneratedImageError(error?.message || 'Failed to generate image')
      setImageAiStatus('Needs retry')
      toast.error(error?.message || 'Failed to generate image')
    } finally {
      setGeneratingImage(false)
    }
  }

  const refreshGeneratedImageUrl = async () => {
    if (!generatedImageAssetId) {
      setGeneratedImageError('Generated image URL expired. Please generate again.')
      return
    }

    try {
      const response = await api.ai.getAssetSignedUrl(generatedImageAssetId, user)
      if (!response?.signedUrl) throw new Error('Signed image URL not received from server')
      setGeneratedImageLoading(true)
      setGeneratedImageUrl(response.signedUrl)
      setGeneratedImageError('')
    } catch (error) {
      setGeneratedImageError(error?.message || 'Unable to refresh generated image')
    }
  }

  const handleLoadLastImage = async () => {
    setLoadingLastImage(true)
    setGeneratedImageError('')
    setGeneratedImageLoading(true)
    try {
      const response = await api.ai.getLatestImage(user)
      if (!response?.signedUrl) throw new Error('No generated image found yet')
      setUploadedImageFile(null)
      setUploadedImagePreview('')
      setGeneratedImageUrl(response.signedUrl)
      setGeneratedImageAssetId(response.assetId || null)
      setImageAiStatus('Image ready')
      setActiveStudioStep('image')
      await loadGeneratedImages({ silent: true })
      toast.success('Last generated image loaded')
    } catch (error) {
      setGeneratedImageLoading(false)
      setGeneratedImageError(error?.message || 'No generated image found yet')
      toast.error(error?.message || 'No generated image found yet')
    } finally {
      setLoadingLastImage(false)
    }
  }

  const handleGenerateVideo = async () => {
    const prompt = motionPrompt.trim()
    const imageUrl = generatedImageUrl
    const imageAssetId = generatedImageAssetId

    if (!uploadedImageFile && !imageAssetId && !imageUrl) {
      toast.error('Please upload an image or generate one first')
      return
    }

    if (!prompt) {
      toast.error('Motion prompt is required')
      return
    }

    setGeneratingVideo(true)
    setVideoAiStatus('Queued')
    try {
      const response = await api.ai.generateVideo({
        imageFile: uploadedImageFile,
        imageAssetId: uploadedImageFile ? undefined : imageAssetId,
        imageUrl,
        prompt,
        duration,
        sessionUser: user,
      })
      if (!response?.taskId) {
        throw new Error('Task ID not received from server')
      }

      setTaskId(response.taskId)
      setTaskStatus(response.status || 'pending')
      setVideoAiStatus('Processing')
      setGeneratedVideoUrl('')
      setGeneratedVideoAssetId(null)
      setCreditsSpent((value) => value + Number(response?.reservedCredits || 0))
      if (user?.aiCredits !== undefined && response?.reservedCredits) {
        setUser({ ...user, aiCredits: Math.max(0, Number(user.aiCredits) - Number(response.reservedCredits)) })
      }
      toast.success('Video generation started')
    } catch (error) {
      setVideoAiStatus('Needs retry')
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
      const response = await api.ai.getVideoStatus(taskId, user)
      const status = response?.status || 'UNKNOWN'
      setTaskStatus(status)
      if (status === 'COMPLETED' && response?.signedUrl) {
        setGeneratedVideoUrl(response.signedUrl)
        setGeneratedVideoAssetId(response.assetId || null)
        setVideoAiStatus('Video ready')
        loadGeneratedVideos({ page: 1, silent: true })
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

  const sourceImageUrl = uploadedImagePreview || generatedImageUrl

  return (
    <div className="flex flex-col gap-5">
      <Card className="p-5 md:p-6 bg-[rgb(var(--bg-surface))] text-[rgb(var(--fg-primary))] border-border-strong shadow-[0_12px_36px_rgba(15,23,42,0.10)]">
        <div className="flex flex-col gap-3 mb-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2 className="text-xl md:text-2xl font-black tracking-tight flex items-center gap-2">
              <Sparkles size={22} className="text-brand" /> AI Creative Studio
            </h2>
            <p className="text-sm text-fg-muted mt-1">Generate a premium ad image, then turn that exact private asset into a short video.</p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:justify-end">
            <StatusPill icon={ShieldCheck} label="Private assets" value="Signed URLs" />
            <StatusPill icon={BadgeIndianRupee} label="AI credits" value={user?.aiCredits ?? 'Ready'} />
            <StatusPill icon={Sparkles} label="Image AI" value={imageAiStatus} />
            <StatusPill icon={Film} label="Video AI" value={videoAiStatus} />
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="AI Studio mode">
              <StepCard
                icon={ImageIcon}
                title="1. Image"
                text="Prompt, generate, or open last image"
                active={activeStudioStep === 'image'}
                done={!!generatedImageUrl}
                onClick={() => setActiveStudioStep('image')}
              />
              <StepCard
                icon={Clapperboard}
                title="2. Video"
                text="Upload/source image, then animate"
                active={activeStudioStep === 'video'}
                done={!!generatedVideoUrl}
                onClick={() => setActiveStudioStep('video')}
              />
            </div>

            {activeStudioStep === 'image' ? (
              <div className="space-y-3 rounded-2xl border border-border-soft bg-[rgb(var(--bg-surface-2))] p-3 md:p-4">
                <label className="block text-xs font-bold uppercase tracking-[0.15em] text-fg-muted">Reference Image</label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFileChange}
                />
                <p className="text-xs text-fg-muted">Optional image upload karo to AI us image ko edit/transform karega. Blank rakho to fresh image generate hogi.</p>

                <label className="block text-xs font-bold uppercase tracking-[0.15em] text-fg-muted">Image Prompt</label>
                <textarea
                  value={imagePrompt}
                  onChange={(event) => setImagePrompt(event.target.value)}
                  rows={4}
                  className="w-full rounded-xl border border-border-strong bg-[rgb(var(--bg-surface))] px-3 py-2 text-sm font-medium text-[rgb(var(--fg-primary))] placeholder:text-[rgb(var(--fg-muted))] outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"
                  placeholder="Describe the image you want to generate"
                />
                <div className="grid gap-2 sm:grid-cols-2">
                  <Button onClick={handleGenerateImage} loading={generatingImage} className="w-full min-h-12">
                    <Wand2 size={16} /> Generate Pro Image
                  </Button>
                  <Button variant="outline" onClick={handleLoadLastImage} loading={loadingLastImage} className="w-full min-h-12">
                    <ImageIcon size={16} /> Last generated image
                  </Button>
                </div>
                <GeneratedImageHistory
                  images={generatedImages}
                  activeAssetId={generatedImageAssetId}
                  loading={loadingGeneratedImages}
                  page={generatedImagePage}
                  totalPages={generatedImageTotalPages}
                  onRefresh={() => loadGeneratedImages({ page: generatedImagePage })}
                  onPageChange={(page) => loadGeneratedImages({ page })}
                  onSelect={selectGeneratedImage}
                />
              </div>
            ) : (
              <div className="space-y-3 rounded-2xl border border-border-soft bg-[rgb(var(--bg-surface-2))] p-3 md:p-4">
                <label className="block text-xs font-bold uppercase tracking-[0.15em] text-fg-muted">Video Source Image</label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFileChange}
                />
                <p className="text-xs text-fg-muted">Upload image select karoge to video us image se banega. Upload blank rahe to current generated/source image use hoga.</p>

                <label className="block text-xs font-bold uppercase tracking-[0.15em] text-fg-muted pt-1">Motion Prompt</label>
                <textarea
                  value={motionPrompt}
                  onChange={(event) => setMotionPrompt(event.target.value)}
                  rows={4}
                  className="w-full rounded-xl border border-border-strong bg-[rgb(var(--bg-surface))] px-3 py-2 text-sm font-medium text-[rgb(var(--fg-primary))] placeholder:text-[rgb(var(--fg-muted))] outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"
                  placeholder="Describe camera movement and animation style"
                />

                <div className="grid gap-2 sm:grid-cols-[132px_1fr_1fr] sm:items-stretch">
                  <select
                    value={duration}
                    onChange={(event) => setDuration(Number(event.target.value))}
                    className="h-12 rounded-xl border border-border-strong bg-[rgb(var(--bg-surface))] px-3 text-sm font-semibold text-[rgb(var(--fg-primary))]"
                  >
                    <option value={5}>5 seconds</option>
                    <option value={10}>10 seconds</option>
                  </select>
                  <Button onClick={handleGenerateVideo} loading={generatingVideo} className="w-full min-h-12">
                    <Film size={16} /> Generate Video
                  </Button>
                  <Button variant="outline" onClick={handleCheckStatus} loading={checkingStatus} className="w-full min-h-12">
                    <RefreshCw size={16} /> Check Status
                  </Button>
                </div>
                <GeneratedVideoHistory
                  videos={generatedVideos}
                  activeAssetId={generatedVideoAssetId}
                  loading={loadingGeneratedVideos}
                  page={generatedVideoPage}
                  totalPages={generatedVideoTotalPages}
                  onRefresh={() => loadGeneratedVideos({ page: generatedVideoPage })}
                  onPageChange={(page) => loadGeneratedVideos({ page })}
                  onSelect={selectGeneratedVideo}
                />
              </div>
            )}

            {taskId ? (
              <div className="rounded-xl border border-border-strong bg-[rgb(var(--bg-surface-2))] px-3 py-2 text-xs text-[rgb(var(--fg-primary))]">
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

            <div className="rounded-xl border border-border-strong bg-[rgb(var(--bg-surface-2))] p-3 text-xs text-[rgb(var(--fg-secondary))]">
              <div className="font-bold text-fg">Generation contract</div>
              <div className="mt-1">Final assets are saved to your private server storage and opened through expiring signed URLs.</div>
              {creditsSpent > 0 ? <div className="mt-1 font-semibold text-brand">Credits charged this session: {creditsSpent}</div> : null}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-fg-muted mb-2">{activeStudioStep === 'video' ? 'Source Image' : 'Generated Image'}</p>
              <div className="relative aspect-video rounded-xl border border-border-soft bg-muted overflow-hidden">
                {sourceImageUrl ? (
                  <img
                    src={sourceImageUrl}
                    alt={activeStudioStep === 'video' ? 'Video source visual' : 'Generated visual'}
                    className={`h-full w-full object-cover ${generatedImageLoading ? 'opacity-0' : 'opacity-100'}`}
                    onLoad={() => {
                      setGeneratedImageError('')
                      setGeneratedImageLoading(false)
                    }}
                    onError={uploadedImagePreview ? undefined : () => {
                      setGeneratedImageLoading(false)
                      setGeneratedImageError('Image link expired or could not load. Refresh the secure link.')
                    }}
                  />
                ) : (
                  <div className="h-full w-full grid place-items-center px-4 text-center text-sm font-semibold text-[rgb(var(--fg-muted))]">
                    {generatedImageError || 'No generated image yet'}
                  </div>
                )}
                {generatedImageLoading ? (
                  <div className="absolute inset-0 grid place-items-center text-sm font-semibold text-[rgb(var(--fg-muted))]">
                    <span className="inline-flex items-center gap-2"><LoaderCircle size={16} className="animate-spin" /> Loading generated image</span>
                  </div>
                ) : null}
                {generatedImageError && generatedImageUrl ? (
                  <div className="absolute inset-0 grid place-items-center bg-muted px-4 text-center text-sm font-semibold text-[rgb(var(--fg-muted))]">
                    <span>{generatedImageError}</span>
                  </div>
                ) : null}
              </div>
              {generatedImageUrl ? (
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                  <a href={generatedImageUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-brand">
                    <Download size={13} /> Open signed image
                  </a>
                  {generatedImageAssetId ? (
                    <button type="button" onClick={refreshGeneratedImageUrl} className="inline-flex items-center gap-1 font-semibold text-fg-muted hover:text-brand">
                      <RefreshCw size={13} /> Refresh link
                    </button>
                  ) : null}
                  {generatedImageAssetId ? <span className="rounded-md bg-muted px-2 py-1 font-semibold text-fg-muted">Asset #{generatedImageAssetId}</span> : null}
                </div>
              ) : null}
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-fg-muted mb-2">Generated Video</p>
              <div className="aspect-video rounded-xl border border-border-soft bg-muted overflow-hidden">
                {generatedVideoUrl ? (
                  <video src={generatedVideoUrl} controls className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full grid place-items-center px-4 text-center text-sm font-semibold text-[rgb(var(--fg-muted))]">Video result will appear here after completion</div>
                )}
              </div>
              {generatedVideoUrl ? (
                <a href={generatedVideoUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                  <Download size={13} /> Open signed video
                </a>
              ) : null}
              {generatedVideoAssetId ? <span className="ml-2 text-xs font-semibold text-fg-muted">Asset #{generatedVideoAssetId}</span> : null}
            </div>
          </div>
        </div>
      </Card>

      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight">Creative Library</h1>
          <p className="text-sm text-fg-muted mt-1">Video creatives from the BrandPilot catalog.</p>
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

function StatusPill({ icon: Icon, label, value }) {
  return (
    <div className="pointer-events-none rounded-xl border border-border-soft bg-[rgb(var(--bg-surface-2))] px-3 py-2 shadow-sm select-none">
      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[rgb(var(--fg-muted))]"><Icon size={12} /> {label}</div>
      <div className="mt-0.5 text-sm font-black text-[rgb(var(--fg-primary))] break-words">{value}</div>
    </div>
  )
}

function GeneratedImageHistory({ images, activeAssetId, loading, compact = false, page, totalPages, onRefresh, onPageChange, onSelect }) {
  return (
    <div className="rounded-xl border border-border-soft bg-[rgb(var(--bg-surface))] p-2.5">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div>
          <div className="text-xs font-black uppercase tracking-[0.14em] text-fg-muted">Generated Images</div>
          {!compact ? <div className="text-xs text-fg-muted">Click any image to preview or use it for video.</div> : null}
        </div>
        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-border-soft px-2 text-xs font-bold text-fg-muted transition-colors hover:border-brand hover:text-brand"
        >
          {loading ? <LoaderCircle size={13} className="animate-spin" /> : <RefreshCw size={13} />}
          Refresh
        </button>
      </div>

      {images.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border-soft bg-muted/40 px-3 py-4 text-center text-xs font-semibold text-fg-muted">
          {loading ? 'Loading generated images...' : 'No generated images yet'}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {images.map((asset) => (
              <button
                key={asset.assetId}
                type="button"
                onClick={() => onSelect(asset)}
                className={`group relative aspect-square overflow-hidden rounded-lg border bg-muted transition-all ${Number(activeAssetId) === Number(asset.assetId) ? 'border-brand ring-2 ring-brand/30' : 'border-border-soft hover:border-brand/70'}`}
              >
                <img src={asset.signedUrl} alt={`Generated asset ${asset.assetId}`} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <span className="absolute bottom-1 left-1 rounded-md bg-black/65 px-1.5 py-0.5 text-[10px] font-bold text-white">#{asset.assetId}</span>
              </button>
            ))}
          </div>
          <HistoryPager page={page} totalPages={totalPages} loading={loading} onPageChange={onPageChange} />
        </>
      )}
    </div>
  )
}

function GeneratedVideoHistory({ videos, activeAssetId, loading, page, totalPages, onRefresh, onPageChange, onSelect }) {
  return (
    <div className="rounded-xl border border-border-soft bg-[rgb(var(--bg-surface))] p-2.5">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div>
          <div className="text-xs font-black uppercase tracking-[0.14em] text-fg-muted">Generated Videos</div>
          <div className="text-xs text-fg-muted">2 videos per page. Click to preview.</div>
        </div>
        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-border-soft px-2 text-xs font-bold text-fg-muted transition-colors hover:border-brand hover:text-brand"
        >
          {loading ? <LoaderCircle size={13} className="animate-spin" /> : <RefreshCw size={13} />}
          Refresh
        </button>
      </div>

      {videos.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border-soft bg-muted/40 px-3 py-4 text-center text-xs font-semibold text-fg-muted">
          {loading ? 'Loading generated videos...' : 'No generated videos yet'}
        </div>
      ) : (
        <>
          <div className="grid gap-2 sm:grid-cols-2">
            {videos.map((asset) => (
              <button
                key={asset.assetId}
                type="button"
                onClick={() => onSelect(asset)}
                className={`group overflow-hidden rounded-lg border bg-muted text-left transition-all ${Number(activeAssetId) === Number(asset.assetId) ? 'border-brand ring-2 ring-brand/30' : 'border-border-soft hover:border-brand/70'}`}
              >
                <div className="aspect-video overflow-hidden bg-black">
                  <video src={asset.signedUrl} muted preload="metadata" className="h-full w-full object-cover" />
                </div>
                <div className="flex items-center justify-between px-2 py-1.5 text-xs font-bold text-fg-muted">
                  <span>Asset #{asset.assetId}</span>
                  <span>Select</span>
                </div>
              </button>
            ))}
          </div>
          <HistoryPager page={page} totalPages={totalPages} loading={loading} onPageChange={onPageChange} />
        </>
      )}
    </div>
  )
}

function HistoryPager({ page, totalPages, loading, onPageChange }) {
  const currentPage = Number(page) || 1
  const pages = Math.max(Number(totalPages) || 1, 1)
  return (
    <div className="mt-2 flex items-center justify-between gap-2 text-xs font-bold text-fg-muted">
      <button
        type="button"
        disabled={loading || currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="h-8 rounded-lg border border-border-soft px-3 transition-colors hover:border-brand hover:text-brand disabled:opacity-40 disabled:hover:border-border-soft disabled:hover:text-fg-muted"
      >
        Previous
      </button>
      <span>Page {currentPage} / {pages}</span>
      <button
        type="button"
        disabled={loading || currentPage >= pages}
        onClick={() => onPageChange(currentPage + 1)}
        className="h-8 rounded-lg border border-border-soft px-3 transition-colors hover:border-brand hover:text-brand disabled:opacity-40 disabled:hover:border-border-soft disabled:hover:text-fg-muted"
      >
        Next
      </button>
    </div>
  )
}

function StepCard({ icon: Icon, title, text, active, done, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      role="tab"
      aria-selected={active}
      className={`rounded-xl border p-3 text-left shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 ${active ? 'border-brand bg-brand/10 shadow-[0_10px_26px_rgba(249,115,22,0.20)]' : done ? 'border-success/50 bg-success/10 hover:border-success' : 'border-border-strong bg-[rgb(var(--bg-surface))] hover:border-brand/60'}`}
    >
      <div className="flex items-center gap-2 text-sm font-black text-[rgb(var(--fg-primary))]"><Icon size={16} /> {title}</div>
      <div className="mt-1 text-xs font-medium text-[rgb(var(--fg-secondary))]">{active ? 'Selected' : done ? 'Ready' : text}</div>
    </button>
  )
}
