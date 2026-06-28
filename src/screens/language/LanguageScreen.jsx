import { useEffect, useState } from 'react'
import { Check, Languages } from 'lucide-react'
import api from '../../services/api'
import { Card } from '../../ui/Card'
import { EmptyState } from '../../ui/EmptyState'
import { CenterSpinner } from '../../ui/Spinner'

const LANGUAGE_KEY = 'brandpilot-language'

export default function LanguageScreen() {
  const [languages, setLanguages] = useState([])
  const [selected, setSelected] = useState(() => {
    try { return localStorage.getItem(LANGUAGE_KEY) || '' } catch { return '' }
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    api.editor.getLanguages()
      .then((response) => {
        if (cancelled) return
        const data = response?.data || response?.languages || response || []
        setLanguages(Array.isArray(data) ? data : [])
      })
      .catch(() => setLanguages([]))
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  function choose(language) {
    const id = String(language.id || language.languageId || language.name || language.title)
    setSelected(id)
    try { localStorage.setItem(LANGUAGE_KEY, id) } catch { /* noop */ }
  }

  if (loading) return <CenterSpinner />

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl md:text-3xl font-black tracking-tight">Languages</h1>
        <p className="text-sm text-fg-muted mt-1">Choose the preferred language for poster content and catalog browsing.</p>
      </div>

      {languages.length === 0 ? (
        <EmptyState icon={Languages} title="No languages found" description="Language options will appear here when they are available." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {languages.map((language, index) => {
            const id = String(language.id || language.languageId || language.name || language.title || index)
            const active = selected === id
            return (
              <button key={id} onClick={() => choose(language)} className="text-left">
                <Card className={`p-4 transition-colors ${active ? 'border-brand bg-brand/5' : 'hover:border-border-strong'}`}>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-black">{language.name || language.title || language.language || `Language ${index + 1}`}</div>
                      {language.code ? <div className="text-xs text-fg-muted mt-1 uppercase">{language.code}</div> : null}
                    </div>
                    <span className={`grid h-8 w-8 place-items-center rounded-full ${active ? 'bg-brand text-white' : 'bg-muted text-fg-muted'}`}>
                      {active ? <Check size={16} /> : <Languages size={16} />}
                    </span>
                  </div>
                </Card>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
