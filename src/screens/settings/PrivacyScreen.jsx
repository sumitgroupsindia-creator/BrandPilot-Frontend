import { useEffect, useState } from 'react'
import api from '../../services/api'
import { Card } from '../../ui/Card'
import { CenterSpinner } from '../../ui/Spinner'

export default function PrivacyScreen() {
  const [html, setHtml] = useState('')
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    api.app.getPolicy('privacy')
      .then((r) => setHtml(r?.data?.content || r?.content || DEFAULT))
      .catch(() => setHtml(DEFAULT))
      .finally(() => setLoading(false))
  }, [])
  if (loading) return <CenterSpinner />
  return (
    <div className="max-w-3xl flex flex-col gap-6">
      <header>
        <h1 className="text-2xl md:text-3xl font-black tracking-tight">Privacy policy</h1>
        <p className="text-fg-muted mt-1">How we collect, use and protect your data.</p>
      </header>
      <Card className="p-6">
        <div className="text-sm text-fg-secondary space-y-3" dangerouslySetInnerHTML={{ __html: html }} />
      </Card>
    </div>
  )
}

const DEFAULT = `<p>BrandPilot respects your privacy. We collect only what's needed to run the service: account, designs, payment data and basic usage.</p>
<p>We never sell your personal data. You can request export or deletion at any time from Settings → Delete account.</p>`
