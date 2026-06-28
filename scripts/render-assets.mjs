// Render BrandPilot logo SVG → PNG masters for Capacitor assets generator.
// Run with: node scripts/render-assets.mjs
import sharp from 'sharp'
import fs from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const out = path.join(root, 'resources')
await fs.mkdir(out, { recursive: true })

const logoSvg = await fs.readFile(path.join(root, 'public/brand/logo.svg'))

// 1) Full app icon (legacy iOS + Play store) — 1024×1024, gradient + monogram
await sharp(logoSvg, { density: 1024 }).resize(1024, 1024).png()
  .toFile(path.join(out, 'icon.png'))
await sharp(logoSvg, { density: 1024 }).resize(1024, 1024).png()
  .toFile(path.join(out, 'logo.png'))            // alias for newer @capacitor/assets

// 2) Android adaptive — FOREGROUND: white monogram only, transparent bg, inset to safe zone.
//    Android safe zone for adaptive icon is the inner ~66% circle of a 108dp canvas,
//    so we render the monogram at ~62% of canvas to be safe.
const fgSvg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" fill="none">
  <g transform="translate(192 192) scale(1.25)">
    <path d="M148 110 H252 a82 82 0 0 1 82 82 v0 a76 76 0 0 1 -50 71 a80 80 0 0 1 58 76 v0 a84 84 0 0 1 -84 84 H148 Z" fill="#FFFFFF"/>
    <path d="M212 174 H252 a34 34 0 0 1 0 68 H212 Z" fill="rgba(0,0,0,0)"/>
    <path d="M212 286 H260 a38 38 0 0 1 0 76 H212 Z" fill="rgba(0,0,0,0)"/>
    <path d="M360 206 L450 260 L360 314 L380 260 Z" fill="#FFFFFF" opacity="0.95"/>
  </g>
</svg>`)
await sharp(fgSvg, { density: 1024 }).resize(1024, 1024).png()
  .toFile(path.join(out, 'icon-foreground.png'))

// 3) Android adaptive — BACKGROUND: full gradient panel
const bgSvg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1024" y2="1024" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#FB923C"/>
      <stop offset="0.5" stop-color="#EC4899"/>
      <stop offset="1" stop-color="#6366F1"/>
    </linearGradient>
  </defs>
  <rect width="1024" height="1024" fill="url(#g)"/>
</svg>`)
await sharp(bgSvg).resize(1024, 1024).png()
  .toFile(path.join(out, 'icon-background.png'))

// 4) Splash — 2732×2732 with centered logo on gradient
const splashSvg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2732 2732">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="2732" y2="2732" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#FB923C"/>
      <stop offset="0.5" stop-color="#EC4899"/>
      <stop offset="1" stop-color="#6366F1"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.6">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.2"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="2732" height="2732" fill="url(#g)"/>
  <rect width="2732" height="2732" fill="url(#glow)"/>
  <g transform="translate(1116 1116)">
    <rect width="500" height="500" rx="120" fill="#FFFFFF" fill-opacity="0.14"/>
    <g transform="translate(50 50) scale(0.78)">
      <path d="M148 110 H252 a82 82 0 0 1 82 82 v0 a76 76 0 0 1 -50 71 a80 80 0 0 1 58 76 v0 a84 84 0 0 1 -84 84 H148 Z" fill="#FFFFFF"/>
      <path d="M212 174 H252 a34 34 0 0 1 0 68 H212 Z" fill="#EC4899"/>
      <path d="M212 286 H260 a38 38 0 0 1 0 76 H212 Z" fill="#EC4899"/>
      <path d="M360 206 L450 260 L360 314 L380 260 Z" fill="#FFFFFF"/>
    </g>
  </g>
  <text x="1366" y="1820" text-anchor="middle"
        font-family="Inter, -apple-system, system-ui, sans-serif"
        font-size="92" font-weight="900" letter-spacing="-2" fill="#FFFFFF">BrandPilot</text>
  <text x="1366" y="1880" text-anchor="middle"
        font-family="Inter, -apple-system, system-ui, sans-serif"
        font-size="28" font-weight="600" letter-spacing="10" fill="#FFFFFF" opacity="0.8">DESIGN · ANYWHERE</text>
</svg>`)
await sharp(splashSvg).png().toFile(path.join(out, 'splash.png'))

// 5) Splash dark
const splashDarkSvg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2732 2732">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="2732" y2="2732" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#050913"/>
      <stop offset="1" stop-color="#1F1B36"/>
    </linearGradient>
    <linearGradient id="bp" x1="0" y1="0" x2="500" y2="500" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#FB923C"/>
      <stop offset="0.5" stop-color="#EC4899"/>
      <stop offset="1" stop-color="#6366F1"/>
    </linearGradient>
  </defs>
  <rect width="2732" height="2732" fill="url(#g)"/>
  <g transform="translate(1116 1116)">
    <rect width="500" height="500" rx="120" fill="url(#bp)"/>
    <g transform="translate(50 50) scale(0.78)">
      <path d="M148 110 H252 a82 82 0 0 1 82 82 v0 a76 76 0 0 1 -50 71 a80 80 0 0 1 58 76 v0 a84 84 0 0 1 -84 84 H148 Z" fill="#FFFFFF"/>
      <path d="M212 174 H252 a34 34 0 0 1 0 68 H212 Z" fill="#EC4899"/>
      <path d="M212 286 H260 a38 38 0 0 1 0 76 H212 Z" fill="#EC4899"/>
      <path d="M360 206 L450 260 L360 314 L380 260 Z" fill="#FFFFFF"/>
    </g>
  </g>
  <text x="1366" y="1820" text-anchor="middle"
        font-family="Inter, -apple-system, system-ui, sans-serif"
        font-size="92" font-weight="900" letter-spacing="-2" fill="#F8FAFC">BrandPilot</text>
  <text x="1366" y="1880" text-anchor="middle"
        font-family="Inter, -apple-system, system-ui, sans-serif"
        font-size="28" font-weight="600" letter-spacing="10" fill="#94A3B8">DESIGN · ANYWHERE</text>
</svg>`)
await sharp(splashDarkSvg).png().toFile(path.join(out, 'splash-dark.png'))

console.log('✓ Asset masters written to', out)

// 6) Workaround: @capacitor/assets v3 + sharp 0.35 produces solid-black
//    ic_launcher_background.png for every density. Write them directly from
//    our gradient SVG to all 6 mipmap folders.
const androidRes = path.join(root, 'android/app/src/main/res')
try {
  await fs.access(androidRes)
  const densities = [
    ['ldpi', 81], ['mdpi', 108], ['hdpi', 162],
    ['xhdpi', 216], ['xxhdpi', 324], ['xxxhdpi', 432],
  ]
  await Promise.all(densities.map(async ([d, px]) => {
    const dir = path.join(androidRes, `mipmap-${d}`)
    await fs.mkdir(dir, { recursive: true })
    await sharp(bgSvg).resize(px, px).png()
      .toFile(path.join(dir, 'ic_launcher_background.png'))
  }))
  console.log('✓ Wrote adaptive-icon backgrounds for', densities.length, 'densities')
} catch {
  console.log('… android/ not present, skipped per-density bg write')
}
