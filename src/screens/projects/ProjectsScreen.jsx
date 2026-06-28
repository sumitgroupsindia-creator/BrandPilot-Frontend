import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { LayoutGrid, List, Search, Folder, Star, Archive, Trash2, Download, Sparkles } from 'lucide-react'
import { listDownloads, deleteDownload, triggerBrowserDownload } from '../../services/downloads'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../../ui/Tabs'
import { Input } from '../../ui/Input'
import { Button } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { Skeleton } from '../../ui/Skeleton'
import { EmptyState } from '../../ui/EmptyState'
import { toast } from '../../ui/Toaster'
import { cn } from '../../lib/cn'

export default function ProjectsScreen() {
  const [view, setView] = useState('grid')
  const [tab, setTab] = useState('all')
  const [search, setSearch] = useState('')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    setItems(await listDownloads())
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  async function remove(id) {
    await deleteDownload(id)
    toast.success('Removed from projects')
    load()
  }

  const filtered = items.filter((i) => !search || i.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight">Projects</h1>
          <p className="text-fg-muted mt-1">Everything you've exported, organized in one place.</p>
        </div>
        <Link to="/editor/new">
          <Button variant="gradient"><Sparkles size={14} /> New design</Button>
        </Link>
      </header>

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="recent">Recent</TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
            <TabsTrigger value="archived">Archived</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex items-center gap-2">
          <Input className="w-full sm:w-72" placeholder="Search projects…" value={search}
            onChange={(e) => setSearch(e.target.value)} leftIcon={<Search size={16} />} />
          <div className="inline-flex rounded-xl border border-border-soft bg-surface">
            <button onClick={() => setView('grid')}
              className={cn('grid h-10 w-10 place-items-center rounded-xl', view === 'grid' ? 'bg-brand/10 text-brand' : 'text-fg-muted')}>
              <LayoutGrid size={16} />
            </button>
            <button onClick={() => setView('list')}
              className={cn('grid h-10 w-10 place-items-center rounded-xl', view === 'list' ? 'bg-brand/10 text-brand' : 'text-fg-muted')}>
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Folders */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { icon: Folder, label: 'All', count: items.length },
          { icon: Star, label: 'Favorites', count: 0 },
          { icon: Archive, label: 'Archive', count: 0 },
          { icon: Trash2, label: 'Trash', count: 0 },
        ].map(({ icon: Icon, label, count }) => (
          <Card key={label} className="p-4 flex items-center gap-3 cursor-pointer hover:border-border-strong transition-colors">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-muted text-fg-secondary">
              <Icon size={18} />
            </div>
            <div className="flex-1">
              <div className="text-sm font-bold">{label}</div>
              <div className="text-xs text-fg-muted">{count} items</div>
            </div>
          </Card>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="aspect-square" />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={LayoutGrid} title="No projects yet"
          description="Start a new design and your exports will land here."
          action={<Link to="/editor/new"><Button variant="gradient"><Sparkles size={14} /> Create design</Button></Link>}
        />
      ) : view === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((d) => (
            <Card key={d.id} className="overflow-hidden p-0 group">
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img src={d.dataUrl} alt={d.name} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3 gap-2">
                  <button onClick={() => triggerBrowserDownload(d.dataUrl, d.name)}
                    className="grid h-9 w-9 place-items-center rounded-full bg-white text-fg shadow"><Download size={14} /></button>
                  <button onClick={() => remove(d.id)}
                    className="grid h-9 w-9 place-items-center rounded-full bg-white text-danger shadow"><Trash2 size={14} /></button>
                </div>
              </div>
              <div className="p-3">
                <div className="text-sm font-bold truncate">{d.name}</div>
                <div className="text-xs text-fg-muted">{new Date(d.createdAt).toLocaleString()}</div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="divide-y divide-border-soft">
          {filtered.map((d) => (
            <div key={d.id} className="flex items-center gap-4 p-3">
              <img src={d.dataUrl} alt={d.name} className="h-14 w-14 rounded-lg object-cover bg-muted" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold truncate">{d.name}</div>
                <div className="text-xs text-fg-muted">{new Date(d.createdAt).toLocaleString()}</div>
              </div>
              <Button variant="soft" size="sm" onClick={() => triggerBrowserDownload(d.dataUrl, d.name)}>
                <Download size={14} /> Save
              </Button>
              <Button variant="ghost" size="icon-sm" onClick={() => remove(d.id)}>
                <Trash2 size={14} />
              </Button>
            </div>
          ))}
        </Card>
      )}
    </div>
  )
}
