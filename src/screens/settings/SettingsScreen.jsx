import { Card } from '../../ui/Card'
import { Field, Input, Select } from '../../ui/Input'
import { ThemeSwitch } from '../../ui/ThemeSwitch'
import { Bell, Globe, Monitor, Trash2, Download } from 'lucide-react'

export default function SettingsScreen() {
  const lang = localStorage.getItem('brandpilot-lang') || 'en'
  function setLang(v) {
    localStorage.setItem('brandpilot-lang', v)
    location.reload()
  }
  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <header>
        <h1 className="text-2xl md:text-3xl font-black tracking-tight">Settings</h1>
        <p className="text-fg-muted mt-1">Personalize how BrandPilot looks and behaves.</p>
      </header>

      <Card className="p-5">
        <div className="flex items-center gap-3 mb-4">
          <Monitor size={18} className="text-fg-muted" />
          <h2 className="text-base font-bold">Appearance</h2>
        </div>
        <p className="text-sm text-fg-muted mb-3">Switch between light, dark, or follow the system.</p>
        <ThemeSwitch />
      </Card>

      <Card className="p-5">
        <div className="flex items-center gap-3 mb-4">
          <Globe size={18} className="text-fg-muted" />
          <h2 className="text-base font-bold">Language</h2>
        </div>
        <Field label="Interface language">
          <Select value={lang} onChange={(e) => setLang(e.target.value)}>
            <option value="en">English</option>
            <option value="hi">हिन्दी (Hindi)</option>
            <option value="mr">मराठी (Marathi)</option>
            <option value="gu">ગુજરાતી (Gujarati)</option>
            <option value="ta">தமிழ் (Tamil)</option>
            <option value="te">తెలుగు (Telugu)</option>
          </Select>
        </Field>
      </Card>

      <Card className="p-5">
        <div className="flex items-center gap-3 mb-4">
          <Bell size={18} className="text-fg-muted" />
          <h2 className="text-base font-bold">Notifications</h2>
        </div>
        <ToggleRow label="Festival reminders" desc="Get a heads-up before each festival" defaultChecked />
        <ToggleRow label="New templates" desc="When new premium templates land" defaultChecked />
        <ToggleRow label="Offers & subscription" desc="Promotions and renewal reminders" />
      </Card>

      <Card className="p-5">
        <div className="flex items-center gap-3 mb-4">
          <Download size={18} className="text-fg-muted" />
          <h2 className="text-base font-bold">Defaults</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Default canvas">
            <Select defaultValue="square">
              <option value="square">1:1 Square</option>
              <option value="portrait">4:5 Portrait</option>
              <option value="landscape">16:9 Landscape</option>
              <option value="story">9:16 Story</option>
            </Select>
          </Field>
          <Field label="Default export">
            <Select defaultValue="png">
              <option value="png">PNG (transparent)</option>
              <option value="jpg">JPG</option>
              <option value="pdf">PDF</option>
            </Select>
          </Field>
        </div>
      </Card>
    </div>
  )
}

function ToggleRow({ label, desc, defaultChecked }) {
  return (
    <label className="flex items-center justify-between gap-3 py-2.5 border-b border-border-soft last:border-0 cursor-pointer">
      <div>
        <div className="text-sm font-semibold">{label}</div>
        <div className="text-xs text-fg-muted">{desc}</div>
      </div>
      <input type="checkbox" defaultChecked={defaultChecked}
        className="h-5 w-9 appearance-none rounded-full bg-border-strong checked:bg-brand relative cursor-pointer transition-colors
          before:content-[''] before:absolute before:left-0.5 before:top-0.5 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-transform
          checked:before:translate-x-4" />
    </label>
  )
}
