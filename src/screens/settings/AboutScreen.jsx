import { Card } from '../../ui/Card'
import { Sparkles } from 'lucide-react'

export default function AboutScreen() {
  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <header>
        <h1 className="text-2xl md:text-3xl font-black tracking-tight">About BrandPilot</h1>
        <p className="text-fg-muted mt-1">The all-in-one branding & design platform for Indian businesses.</p>
      </header>
      <Card className="overflow-hidden p-0">
        <div className="gradient-hero p-6 text-white flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20 backdrop-blur"><Sparkles /></div>
          <div>
            <h2 className="text-lg font-black">BrandPilot v1.0</h2>
            <p className="text-sm opacity-90">By Sumit Groups</p>
          </div>
        </div>
        <div className="p-6 space-y-3 text-sm">
          <p>BrandPilot helps shop owners, marketers and creators make beautiful festival posters, business cards, and product creatives in seconds — across Web, Android and iOS.</p>
          <p>With 10,000+ premium templates, brand-kit tooling, AI-assisted design, and a powerful editor, you can ship a polished brand presence without a designer.</p>
        </div>
      </Card>
    </div>
  )
}
