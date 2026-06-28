import { useEffect, useRef, useState } from 'react'
import { Stage, Layer, Rect, Text, Image as KImage, Transformer } from 'react-konva'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Type, ImagePlus, Sparkles, Trash2, Download, Undo2, Redo2,
  Layers, Palette, ChevronLeft, ChevronRight, Lock, Unlock,
  Copy, Square as SquareIcon, Sticker as StickerIcon, Wand2,
  Briefcase, LayoutTemplate, Upload, Shapes, QrCode,
  AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline,
  ZoomIn, ZoomOut, Maximize2, Eye, EyeOff,
} from 'lucide-react'
import { saveDownload, triggerBrowserDownload } from '../../services/downloads'
import { useAuth } from '../../auth/AuthContext'
import { Button } from '../../ui/Button'
import { Badge } from '../../ui/Badge'
import { Input, Field, Select, Textarea } from '../../ui/Input'
import { toast } from '../../ui/Toaster'
import { cn } from '../../lib/cn'

const RATIOS = {
  square: { w: 1080, h: 1080, label: '1:1 Square' },
  portrait: { w: 1080, h: 1350, label: '4:5 Portrait' },
  landscape: { w: 1920, h: 1080, label: '16:9 Landscape' },
  story: { w: 1080, h: 1920, label: '9:16 Story' },
  a4: { w: 2480, h: 3508, label: 'A4 Print' },
}

const FONT_FAMILIES = [
  'Inter, sans-serif', 'Georgia, serif', '"Playfair Display", serif',
  'Arial, sans-serif', '"Courier New", monospace', '"Brush Script MT", cursive',
]

const COLOR_SWATCHES = [
  '#0f172a', '#ffffff', '#f97316', '#ec4899', '#8b5cf6', '#3b82f6',
  '#0d9488', '#22c55e', '#eab308', '#ef4444', '#64748b', '#fef3c7',
]

const LEFT_TOOLS = [
  { key: 'templates', label: 'Templates', icon: LayoutTemplate },
  { key: 'uploads', label: 'Uploads', icon: Upload },
  { key: 'text', label: 'Text', icon: Type },
  { key: 'shapes', label: 'Shapes', icon: Shapes },
  { key: 'stickers', label: 'Stickers', icon: StickerIcon },
  { key: 'brand', label: 'Brand', icon: Briefcase },
  { key: 'ai', label: 'AI', icon: Wand2 },
  { key: 'qr', label: 'QR', icon: QrCode },
]

function loadImg(src) {
  return new Promise((resolve, reject) => {
    const i = new window.Image()
    i.crossOrigin = 'anonymous'
    i.onload = () => resolve(i)
    i.onerror = reject
    i.src = src
  })
}

function URLImage({ shapeProps, isSelected, onSelect, onChange }) {
  const [img, setImg] = useState(null)
  const shapeRef = useRef()
  const trRef = useRef()
  useEffect(() => {
    let cancelled = false
    loadImg(shapeProps.src).then((i) => { if (!cancelled) setImg(i) }).catch(() => {})
    return () => { cancelled = true }
  }, [shapeProps.src])
  useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current) {
      trRef.current.nodes([shapeRef.current])
      trRef.current.getLayer().batchDraw()
    }
  }, [isSelected])
  return (
    <>
      <KImage ref={shapeRef} image={img} {...shapeProps}
        draggable={!shapeProps.locked}
        onClick={onSelect} onTap={onSelect}
        onDragEnd={(e) => onChange({ ...shapeProps, x: e.target.x(), y: e.target.y() })}
        onTransformEnd={() => {
          const n = shapeRef.current
          const sx = n.scaleX(), sy = n.scaleY()
          n.scaleX(1); n.scaleY(1)
          onChange({
            ...shapeProps,
            x: n.x(), y: n.y(),
            width: Math.max(20, n.width() * sx),
            height: Math.max(20, n.height() * sy),
            rotation: n.rotation(),
          })
        }} />
      {isSelected && !shapeProps.locked && <Transformer ref={trRef} rotateEnabled />}
    </>
  )
}

function EditableText({ shapeProps, isSelected, onSelect, onChange }) {
  const ref = useRef(), tref = useRef()
  useEffect(() => {
    if (isSelected && tref.current && ref.current) {
      tref.current.nodes([ref.current])
      tref.current.getLayer().batchDraw()
    }
  }, [isSelected])
  return (
    <>
      <Text ref={ref} {...shapeProps}
        draggable={!shapeProps.locked}
        onClick={onSelect} onTap={onSelect}
        onDblClick={() => {
          const v = window.prompt('Edit text', shapeProps.text)
          if (v !== null) onChange({ ...shapeProps, text: v })
        }}
        onDragEnd={(e) => onChange({ ...shapeProps, x: e.target.x(), y: e.target.y() })}
        onTransformEnd={() => {
          const n = ref.current
          const sx = n.scaleX()
          n.scaleX(1); n.scaleY(1)
          onChange({
            ...shapeProps,
            x: n.x(), y: n.y(),
            fontSize: Math.max(8, shapeProps.fontSize * sx),
            rotation: n.rotation(),
          })
        }} />
      {isSelected && !shapeProps.locked && (
        <Transformer ref={tref} rotateEnabled
          enabledAnchors={['top-left', 'top-right', 'bottom-left', 'bottom-right']} />
      )}
    </>
  )
}

export default function EditorScreen() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { activeBusiness } = useAuth()
  const stageRef = useRef()
  const wrapRef = useRef()

  const [ratioKey, setRatioKey] = useState('square')
  const ratio = RATIOS[ratioKey]
  const [scale, setScale] = useState(0.5)
  const [autoFit, setAutoFit] = useState(true)
  const [bgColor, setBgColor] = useState('#ffffff')
  const [bgImage, setBgImage] = useState(location?.state?.poster?.image || '')
  const [layers, setLayers] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [history, setHistory] = useState([])
  const [future, setFuture] = useState([])
  const [leftTool, setLeftTool] = useState('templates')
  const [showLeft, setShowLeft] = useState(true)
  const [showRight, setShowRight] = useState(true)
  const [saving, setSaving] = useState(false)

  // Auto-fit canvas
  useEffect(() => {
    if (!autoFit) return
    function fit() {
      const w = wrapRef.current?.clientWidth || 800
      const h = wrapRef.current?.clientHeight || 600
      const pad = 64
      const s = Math.min((w - pad) / ratio.w, (h - pad) / ratio.h, 1)
      setScale(Math.max(0.1, s))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [ratio, autoFit, showLeft, showRight])

  // Keyboard shortcuts
  useEffect(() => {
    function onKey(e) {
      const meta = e.metaKey || e.ctrlKey
      if (meta && e.key === 'z' && !e.shiftKey) { e.preventDefault(); undo() }
      else if (meta && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) { e.preventDefault(); redo() }
      else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedId && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
          e.preventDefault(); deleteLayer(selectedId)
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedId, layers, history, future])

  function pushHistory(next) {
    setHistory((h) => [...h.slice(-50), layers])
    setFuture([])
    setLayers(next)
  }
  function undo() {
    if (history.length === 0) return
    setFuture((f) => [layers, ...f])
    const prev = history[history.length - 1]
    setHistory(history.slice(0, -1))
    setLayers(prev)
  }
  function redo() {
    if (future.length === 0) return
    setHistory((h) => [...h, layers])
    const next = future[0]
    setFuture(future.slice(1))
    setLayers(next)
  }

  function addText(preset = 'body') {
    const presets = {
      heading: { text: 'Heading', fontSize: 120, fontStyle: 'bold' },
      sub: { text: 'Subheading', fontSize: 64, fontStyle: 'bold' },
      body: { text: 'Body text', fontSize: 42, fontStyle: 'normal' },
    }
    const p = presets[preset]
    const id = `t-${Date.now()}`
    pushHistory([...layers, {
      id, type: 'text', text: p.text,
      x: ratio.w * 0.1, y: ratio.h * 0.4,
      fontSize: p.fontSize, fontStyle: p.fontStyle,
      fill: '#0f172a', fontFamily: 'Inter, sans-serif',
      align: 'left', rotation: 0, opacity: 1, locked: false,
    }])
    setSelectedId(id)
  }

  function addShape(kind) {
    const id = `s-${Date.now()}`
    // Render shape as image of an SVG data URL for simplicity
    const svg = kind === 'circle'
      ? `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='50' fill='%23f97316'/></svg>`
      : `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='8' fill='%236366f1'/></svg>`
    const src = `data:image/svg+xml;utf8,${svg.replace(/#/g, '%23')}`
    pushHistory([...layers, {
      id, type: 'image', src,
      x: ratio.w * 0.3, y: ratio.h * 0.3,
      width: 300, height: 300, rotation: 0, opacity: 1, locked: false,
    }])
    setSelectedId(id)
  }

  function handleAddImage(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const id = `i-${Date.now()}`
      pushHistory([...layers, {
        id, type: 'image', src: reader.result,
        x: ratio.w * 0.2, y: ratio.h * 0.2,
        width: ratio.w * 0.4, height: ratio.w * 0.4,
        rotation: 0, opacity: 1, locked: false,
      }])
      setSelectedId(id)
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  function handleBgImage(e) {
    const file = e.target.files?.[0]; if (!file) return
    const reader = new FileReader()
    reader.onload = () => setBgImage(reader.result)
    reader.readAsDataURL(file); e.target.value = ''
  }

  function addBusinessLogo() {
    const logo = activeBusiness?.logo || activeBusiness?.logoUrl
    if (!logo) { toast.error('Set an active business with a logo first'); return }
    const id = `i-${Date.now()}`
    pushHistory([...layers, {
      id, type: 'image', src: logo,
      x: 60, y: 60, width: 220, height: 220,
      rotation: 0, opacity: 1, locked: false,
    }])
    setSelectedId(id)
  }

  function addBusinessInfo() {
    if (!activeBusiness) { toast.error('Set an active business first'); return }
    const lines = [activeBusiness.name, activeBusiness.phone, activeBusiness.email, activeBusiness.address]
      .filter(Boolean).join('\n')
    const id = `t-${Date.now()}`
    pushHistory([...layers, {
      id, type: 'text', text: lines,
      x: 60, y: ratio.h - 360,
      fontSize: 36, fontStyle: 'normal',
      fill: '#0f172a', fontFamily: 'Inter, sans-serif',
      align: 'left', rotation: 0, opacity: 1, locked: false,
    }])
    setSelectedId(id)
  }

  function updateLayer(id, next) {
    pushHistory(layers.map((l) => l.id === id ? { ...l, ...next } : l))
  }
  function deleteLayer(id) {
    pushHistory(layers.filter((l) => l.id !== id))
    setSelectedId(null)
  }
  function duplicateLayer(id) {
    const l = layers.find((x) => x.id === id); if (!l) return
    const nid = `${l.type}-${Date.now()}`
    pushHistory([...layers, { ...l, id: nid, x: l.x + 40, y: l.y + 40 }])
    setSelectedId(nid)
  }
  function reorder(id, dir) {
    const idx = layers.findIndex((l) => l.id === id); if (idx === -1) return
    const next = [...layers]
    const target = dir === 'up' ? Math.min(layers.length - 1, idx + 1) : Math.max(0, idx - 1)
    ;[next[idx], next[target]] = [next[target], next[idx]]
    pushHistory(next)
  }

  async function exportPoster(format = 'png') {
    setSaving(true)
    try {
      const stage = stageRef.current
      const prev = stage.scale()
      stage.scale({ x: 1, y: 1 })
      const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png'
      const dataUrl = stage.toDataURL({ pixelRatio: 1, mimeType, quality: 0.95 })
      stage.scale(prev)
      const name = `BrandPilot-${Date.now()}.${format}`
      await saveDownload({ name, dataUrl, type: 'image', templateId: id || null })
      triggerBrowserDownload(dataUrl, name)
      toast.success('Exported to projects')
    } catch (err) { toast.error(err?.message || 'Export failed') }
    finally { setSaving(false) }
  }

  const selected = layers.find((l) => l.id === selectedId)

  return (
    <div className="flex flex-col h-dvh bg-app text-fg safe-top">
      {/* Top toolbar */}
      <header className="glass shrink-0 border-b border-border-soft px-3 sm:px-5 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <button onClick={() => navigate(-1)}
            className="grid h-9 w-9 place-items-center rounded-xl bg-muted text-fg-secondary hover:text-fg">
            <ChevronLeft size={18} />
          </button>
          <div className="hidden sm:flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl gradient-hero text-white font-extrabold text-xs">BP</div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold">Untitled design</span>
              <span className="text-[11px] text-fg-muted">{ratio.label}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <ToolbarBtn onClick={undo} disabled={history.length === 0} title="Undo (Ctrl/⌘ Z)">
            <Undo2 size={16} />
          </ToolbarBtn>
          <ToolbarBtn onClick={redo} disabled={future.length === 0} title="Redo (Ctrl/⌘ Y)">
            <Redo2 size={16} />
          </ToolbarBtn>
          <div className="hidden sm:flex items-center gap-1 ml-2 px-2 rounded-xl bg-muted h-9">
            <button onClick={() => { setAutoFit(false); setScale((s) => Math.max(0.1, s - 0.1)) }}
              className="text-fg-muted hover:text-fg"><ZoomOut size={16} /></button>
            <span className="text-xs font-semibold w-10 text-center">{Math.round(scale * 100)}%</span>
            <button onClick={() => { setAutoFit(false); setScale((s) => Math.min(2, s + 0.1)) }}
              className="text-fg-muted hover:text-fg"><ZoomIn size={16} /></button>
            <button onClick={() => setAutoFit(true)} className="text-fg-muted hover:text-fg ml-1" title="Fit">
              <Maximize2 size={14} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setShowLeft((v) => !v)} className="hidden md:inline-flex">
            {showLeft ? <EyeOff size={14} /> : <Eye size={14} />}
          </Button>
          <Button variant="primary" size="sm" loading={saving} onClick={() => exportPoster('png')}>
            <Download size={14} /> Export
          </Button>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* Left rail */}
        <aside className="hidden md:flex shrink-0 border-r border-border-soft bg-surface w-16 flex-col items-center py-3 gap-1">
          {LEFT_TOOLS.map(({ key, label, icon: Icon }) => (
            <button key={key} onClick={() => { setLeftTool(key); setShowLeft(true) }}
              className={cn(
                'group relative flex flex-col items-center gap-0.5 w-12 h-14 rounded-xl transition-colors',
                leftTool === key && showLeft
                  ? 'bg-brand/10 text-brand'
                  : 'text-fg-muted hover:bg-muted hover:text-fg',
              )}>
              <Icon size={18} />
              <span className="text-[10px] font-semibold">{label}</span>
            </button>
          ))}
        </aside>

        {/* Left tool panel */}
        <AnimatePresence>
          {showLeft && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 280, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="shrink-0 border-r border-border-soft bg-surface-2 overflow-hidden"
            >
              <div className="w-[280px] h-full overflow-y-auto p-4">
                <LeftPanel tool={leftTool} onAddText={addText} onAddImage={handleAddImage}
                  onAddBg={handleBgImage} onAddLogo={addBusinessLogo} onAddInfo={addBusinessInfo}
                  onAddShape={addShape} />
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Canvas */}
        <div ref={wrapRef} className="flex-1 min-w-0 relative overflow-hidden grid place-items-center gradient-mesh"
          onMouseDown={(e) => { if (e.target === e.currentTarget) setSelectedId(null) }}>
          <div className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgba(148,163,184,0.18) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              opacity: 0.5,
            }} />
          <div className="relative shadow-[0_30px_80px_rgba(15,23,42,0.18)] rounded-md overflow-hidden">
            <Stage ref={stageRef} width={ratio.w * scale} height={ratio.h * scale}
              scale={{ x: scale, y: scale }}
              onMouseDown={(e) => { if (e.target === e.target.getStage()) setSelectedId(null) }}>
              <Layer>
                <Rect x={0} y={0} width={ratio.w} height={ratio.h} fill={bgColor} />
                {bgImage && (
                  <URLImage
                    shapeProps={{ id: 'bg', src: bgImage, x: 0, y: 0, width: ratio.w, height: ratio.h, rotation: 0, locked: true }}
                    isSelected={false} onSelect={() => {}} onChange={() => {}} />
                )}
                {layers.map((layer) => {
                  const props = {
                    shapeProps: layer,
                    isSelected: layer.id === selectedId,
                    onSelect: () => setSelectedId(layer.id),
                    onChange: (next) => updateLayer(layer.id, next),
                  }
                  return layer.type === 'text'
                    ? <EditableText key={layer.id} {...props} />
                    : <URLImage key={layer.id} {...props} />
                })}
              </Layer>
            </Stage>
          </div>
        </div>

        {/* Right inspector */}
        <AnimatePresence>
          {showRight && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 300, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="hidden lg:block shrink-0 border-l border-border-soft bg-surface-2 overflow-hidden"
            >
              <div className="w-[300px] h-full overflow-y-auto p-4">
                <RightPanel
                  selected={selected} updateLayer={updateLayer}
                  deleteLayer={deleteLayer} duplicateLayer={duplicateLayer}
                  reorder={reorder}
                  ratioKey={ratioKey} setRatioKey={setRatioKey}
                  bgColor={bgColor} setBgColor={setBgColor}
                  setBgImage={setBgImage}
                  layers={layers} selectedId={selectedId} setSelectedId={setSelectedId}
                  exportPoster={exportPoster}
                />
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function ToolbarBtn({ children, className, ...props }) {
  return (
    <button {...props}
      className={cn(
        'grid h-9 w-9 place-items-center rounded-xl bg-muted text-fg-secondary hover:text-fg disabled:opacity-40 disabled:hover:text-fg-secondary',
        className,
      )}>
      {children}
    </button>
  )
}

function LeftPanel({ tool, onAddText, onAddImage, onAddBg, onAddLogo, onAddInfo, onAddShape }) {
  if (tool === 'text') {
    return (
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-bold">Add text</h3>
        <button onClick={() => onAddText('heading')}
          className="w-full text-left rounded-xl border border-border-soft p-4 hover:border-brand">
          <span className="text-2xl font-black">Add a heading</span>
        </button>
        <button onClick={() => onAddText('sub')}
          className="w-full text-left rounded-xl border border-border-soft p-4 hover:border-brand">
          <span className="text-base font-bold">Add a subheading</span>
        </button>
        <button onClick={() => onAddText('body')}
          className="w-full text-left rounded-xl border border-border-soft p-4 hover:border-brand">
          <span className="text-sm">Add body text</span>
        </button>
      </div>
    )
  }
  if (tool === 'uploads') {
    return (
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-bold">Uploads</h3>
        <label className="grid place-items-center h-32 rounded-2xl border-2 border-dashed border-border-strong text-fg-muted cursor-pointer hover:border-brand hover:text-brand">
          <div className="flex flex-col items-center gap-2">
            <Upload size={20} />
            <span className="text-sm font-semibold">Upload image</span>
            <span className="text-xs">PNG, JPG, SVG · up to 10MB</span>
          </div>
          <input type="file" hidden accept="image/*" onChange={onAddImage} />
        </label>
        <label className="text-xs font-semibold text-fg-muted">Background</label>
        <label className="rounded-xl border border-border-soft p-3 text-sm cursor-pointer hover:border-brand">
          Replace background
          <input type="file" hidden accept="image/*" onChange={onAddBg} />
        </label>
      </div>
    )
  }
  if (tool === 'shapes') {
    return (
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-bold">Shapes</h3>
        <div className="grid grid-cols-3 gap-2">
          <ShapeBtn onClick={() => onAddShape('square')}>
            <div className="h-10 w-10 rounded-md bg-indigo-500" />
          </ShapeBtn>
          <ShapeBtn onClick={() => onAddShape('circle')}>
            <div className="h-10 w-10 rounded-full bg-brand" />
          </ShapeBtn>
        </div>
      </div>
    )
  }
  if (tool === 'brand') {
    return (
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-bold">Brand kit</h3>
        <button onClick={onAddLogo} className="rounded-xl border border-border-soft p-3 text-sm hover:border-brand text-left">
          <Briefcase size={16} className="mb-1" /> Add business logo
        </button>
        <button onClick={onAddInfo} className="rounded-xl border border-border-soft p-3 text-sm hover:border-brand text-left">
          <Type size={16} className="mb-1" /> Insert business details
        </button>
      </div>
    )
  }
  if (tool === 'ai') {
    return (
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-bold flex items-center gap-1.5"><Wand2 size={14} /> AI tools</h3>
        <p className="text-xs text-fg-muted">Coming soon — text-to-poster, background remover, magic resize, AI palette.</p>
        <Button variant="gradient" size="sm">Join beta</Button>
      </div>
    )
  }
  // templates default
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-sm font-bold">Templates</h3>
      <Input placeholder="Search templates…" />
      <div className="grid grid-cols-2 gap-2 mt-1">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="aspect-square rounded-xl bg-muted bp-skeleton" />
        ))}
      </div>
    </div>
  )
}

function ShapeBtn({ children, ...props }) {
  return (
    <button {...props}
      className="aspect-square grid place-items-center rounded-xl border border-border-soft bg-surface hover:border-brand">
      {children}
    </button>
  )
}

function RightPanel({
  selected, updateLayer, deleteLayer, duplicateLayer, reorder,
  ratioKey, setRatioKey, bgColor, setBgColor, setBgImage,
  layers, selectedId, setSelectedId, exportPoster,
}) {
  if (selected) {
    return (
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold">{selected.type === 'text' ? 'Text' : 'Image'}</h3>
          <div className="flex gap-1">
            <ToolbarBtn onClick={() => updateLayer(selected.id, { locked: !selected.locked })} title="Lock">
              {selected.locked ? <Lock size={14} /> : <Unlock size={14} />}
            </ToolbarBtn>
            <ToolbarBtn onClick={() => duplicateLayer(selected.id)} title="Duplicate"><Copy size={14} /></ToolbarBtn>
            <ToolbarBtn onClick={() => deleteLayer(selected.id)} title="Delete" className="hover:text-danger"><Trash2 size={14} /></ToolbarBtn>
          </div>
        </div>

        {selected.type === 'text' && (
          <>
            <Field label="Text"><Textarea value={selected.text}
              onChange={(e) => updateLayer(selected.id, { text: e.target.value })} /></Field>
            <Field label="Font">
              <Select value={selected.fontFamily}
                onChange={(e) => updateLayer(selected.id, { fontFamily: e.target.value })}>
                {FONT_FAMILIES.map((f) => <option key={f} value={f}>{f.split(',')[0].replace(/['"]/g, '')}</option>)}
              </Select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Size"><Input type="number" value={Math.round(selected.fontSize)}
                onChange={(e) => updateLayer(selected.id, { fontSize: Number(e.target.value) })} /></Field>
              <Field label="Opacity"><Input type="number" min="0" max="100"
                value={Math.round((selected.opacity ?? 1) * 100)}
                onChange={(e) => updateLayer(selected.id, { opacity: Number(e.target.value) / 100 })} /></Field>
            </div>
            <Field label="Color">
              <div className="grid grid-cols-6 gap-1.5">
                {COLOR_SWATCHES.map((c) => (
                  <button key={c} onClick={() => updateLayer(selected.id, { fill: c })}
                    style={{ background: c }}
                    className={cn(
                      'h-8 rounded-lg border transition-all',
                      selected.fill === c ? 'border-brand ring-2 ring-brand/40 scale-110' : 'border-border-soft',
                    )} />
                ))}
              </div>
              <input type="color" value={selected.fill} className="mt-2 h-8 w-full rounded-lg cursor-pointer"
                onChange={(e) => updateLayer(selected.id, { fill: e.target.value })} />
            </Field>
            <Field label="Style">
              <div className="grid grid-cols-3 gap-1.5">
                <StyleBtn active={selected.fontStyle?.includes('bold')}
                  onClick={() => toggleStyle('bold')}>
                  <Bold size={14} />
                </StyleBtn>
                <StyleBtn active={selected.fontStyle?.includes('italic')}
                  onClick={() => toggleStyle('italic')}>
                  <Italic size={14} />
                </StyleBtn>
                <StyleBtn><Underline size={14} /></StyleBtn>
              </div>
            </Field>
            <Field label="Align">
              <div className="grid grid-cols-3 gap-1.5">
                {[['left', AlignLeft], ['center', AlignCenter], ['right', AlignRight]].map(([v, Icon]) => (
                  <StyleBtn key={v} active={selected.align === v}
                    onClick={() => updateLayer(selected.id, { align: v })}>
                    <Icon size={14} />
                  </StyleBtn>
                ))}
              </div>
            </Field>
          </>
        )}

        {selected.type === 'image' && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Width"><Input type="number" value={Math.round(selected.width)}
                onChange={(e) => updateLayer(selected.id, { width: Number(e.target.value) })} /></Field>
              <Field label="Height"><Input type="number" value={Math.round(selected.height)}
                onChange={(e) => updateLayer(selected.id, { height: Number(e.target.value) })} /></Field>
            </div>
            <Field label="Opacity"><Input type="number" min="0" max="100"
              value={Math.round((selected.opacity ?? 1) * 100)}
              onChange={(e) => updateLayer(selected.id, { opacity: Number(e.target.value) / 100 })} /></Field>
            <Field label="Rotation"><Input type="number" value={Math.round(selected.rotation || 0)}
              onChange={(e) => updateLayer(selected.id, { rotation: Number(e.target.value) })} /></Field>
          </>
        )}
      </div>
    )

    function toggleStyle(s) {
      const cur = selected.fontStyle || ''
      const has = cur.includes(s)
      const list = cur.split(' ').filter(Boolean)
      const next = has ? list.filter((x) => x !== s).join(' ') : [...list, s].join(' ')
      updateLayer(selected.id, { fontStyle: next || 'normal' })
    }
  }

  // No selection → canvas / layers / export
  return (
    <div className="flex flex-col gap-5">
      <Field label="Canvas size">
        <Select value={ratioKey} onChange={(e) => setRatioKey(e.target.value)}>
          {Object.entries(RATIOS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </Select>
      </Field>

      <Field label="Background">
        <div className="grid grid-cols-6 gap-1.5">
          {COLOR_SWATCHES.map((c) => (
            <button key={c} onClick={() => setBgColor(c)} style={{ background: c }}
              className={cn(
                'h-8 rounded-lg border transition-all',
                bgColor === c ? 'border-brand ring-2 ring-brand/40 scale-110' : 'border-border-soft',
              )} />
          ))}
        </div>
        <input type="color" value={bgColor} className="mt-2 h-8 w-full rounded-lg cursor-pointer"
          onChange={(e) => setBgColor(e.target.value)} />
        <button onClick={() => setBgImage('')}
          className="mt-2 text-xs font-semibold text-fg-muted hover:text-fg w-full text-left">
          Clear background image
        </button>
      </Field>

      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold uppercase tracking-wide text-fg-muted">Layers</h3>
          <Badge>{layers.length}</Badge>
        </div>
        <div className="flex flex-col gap-1 max-h-60 overflow-y-auto pr-1">
          {[...layers].reverse().map((l) => (
            <button key={l.id} onClick={() => setSelectedId(l.id)}
              className={cn(
                'flex items-center gap-2 px-2.5 py-2 rounded-xl text-sm text-left',
                selectedId === l.id ? 'bg-brand/10 text-brand' : 'hover:bg-muted',
              )}>
              {l.type === 'text' ? <Type size={14} /> : <ImagePlus size={14} />}
              <span className="flex-1 truncate text-xs font-semibold">
                {l.type === 'text' ? (l.text?.slice(0, 18) || 'Text') : 'Image'}
              </span>
              {l.locked && <Lock size={12} className="text-fg-muted" />}
            </button>
          ))}
          {layers.length === 0 && (
            <p className="text-xs text-fg-muted px-2 py-3">Nothing yet. Add text or upload an image.</p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Button variant="gradient" size="lg" className="w-full" onClick={() => exportPoster('png')}>
          <Download size={16} /> Export PNG
        </Button>
        <Button variant="soft" size="sm" className="w-full" onClick={() => exportPoster('jpg')}>
          Export JPG
        </Button>
      </div>
    </div>
  )
}

function StyleBtn({ children, active, ...props }) {
  return (
    <button {...props}
      className={cn(
        'h-9 inline-flex items-center justify-center rounded-lg border transition-all',
        active
          ? 'bg-brand/10 border-brand/30 text-brand'
          : 'bg-surface border-border-soft text-fg-secondary hover:border-border-strong hover:text-fg',
      )}>
      {children}
    </button>
  )
}
