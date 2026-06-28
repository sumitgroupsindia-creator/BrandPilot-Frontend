// Local downloads/projects store using IndexedDB (idb-keyval)
// Each download: { id, name, dataUrl, createdAt, type: 'image'|'pdf', templateId? }

import { get, set, del, keys } from 'idb-keyval'

const PREFIX = 'bp-download-'

export async function saveDownload(item) {
  const id = item.id || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const record = {
    id,
    name: item.name || 'BrandPilot poster',
    dataUrl: item.dataUrl,
    type: item.type || 'image',
    templateId: item.templateId || null,
    createdAt: Date.now(),
  }
  await set(PREFIX + id, record)
  return record
}

export async function listDownloads() {
  const allKeys = await keys()
  const downloadKeys = allKeys.filter((k) => typeof k === 'string' && k.startsWith(PREFIX))
  const items = await Promise.all(downloadKeys.map((k) => get(k)))
  return items.filter(Boolean).sort((a, b) => b.createdAt - a.createdAt)
}

export async function deleteDownload(id) {
  await del(PREFIX + id)
}

// Save dataUrl to user's device (browser download)
export function triggerBrowserDownload(dataUrl, fileName) {
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
