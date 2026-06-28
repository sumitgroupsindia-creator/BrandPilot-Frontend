import { Palette, Upload, Type, Plus } from 'lucide-react'
import { Card } from '../../ui/Card'
import { Button } from '../../ui/Button'
import { Field, Input } from '../../ui/Input'
import { useAuth } from '../../auth/AuthContext'

export default function BrandKitScreen() {
  const { activeBusiness } = useAuth()
  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <header className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight">Brand Kit</h1>
          <p className="text-fg-muted mt-1">Centralise your logo, colors, fonts and presets.</p>
        </div>
        <Button variant="gradient"><Plus size={14} /> New brand</Button>
      </header>

      <Card className="p-6">
        <h2 className="text-base font-bold mb-1">Active brand</h2>
        <p className="text-sm text-fg-muted mb-4">{activeBusiness?.name || 'No active business selected. Pick one from Business list.'}</p>

        <div className="grid md:grid-cols-3 gap-5">
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3 text-sm font-bold"><Upload size={14} /> Logos</div>
            {activeBusiness?.logo
              ? <img src={activeBusiness.logo} alt="Logo" className="h-24 w-24 object-contain rounded-xl bg-muted" />
              : <div className="h-24 w-24 grid place-items-center rounded-xl border-2 border-dashed border-border-strong text-fg-muted text-xs">+ Add</div>}
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3 text-sm font-bold"><Palette size={14} /> Colors</div>
            <div className="grid grid-cols-5 gap-2">
              {['#f97316', '#ec4899', '#6366f1', '#0d9488', '#0f172a'].map((c) => (
                <div key={c} className="aspect-square rounded-lg" style={{ background: c }} />
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3 text-sm font-bold"><Type size={14} /> Fonts</div>
            <div className="space-y-2 text-sm">
              <div className="font-bold">Inter Bold</div>
              <div>Inter Regular</div>
              <div className="italic">Inter Italic</div>
            </div>
          </Card>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-base font-bold mb-4">Defaults applied to new designs</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Default heading font"><Input defaultValue="Inter" /></Field>
          <Field label="Default body font"><Input defaultValue="Inter" /></Field>
          <Field label="Primary brand color"><Input type="color" defaultValue="#f97316" className="h-10" /></Field>
          <Field label="Accent color"><Input type="color" defaultValue="#6366f1" className="h-10" /></Field>
        </div>
      </Card>
    </div>
  )
}
