# BrandPilot

BrandPilot is a React web app for poster, branding, and campaign creation — rebuilt from SG Digital Poster with modern stack. Now connected to production backend at `https://panel.sumitgroups.com/`.

**Tagline:** Business poster banana ab pilot mode par.

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`.

## Build for Production

```bash
npm run build
```

Output in `dist/` folder ready to deploy.

## 🚀 Deploy to public_html

```bash
# After building, copy to your hosting:
cp -r dist/* /path/to/your/public_html/brandpilot/

# Then access at: https://yourdomain.com/brandpilot/
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete deployment guide.

## ✅ Backend Integration

**Status:** Connected to live backend  
**API URL:** `https://panel.sumitgroups.com/`  
**Services Available:** Auth, Content, Business, Editor, Products, Subscriptions, Referrals, VCard, Profile

```javascript
// Example usage
import api from './services/api'

await api.auth.login(email, password)
await api.content.getCategories()
await api.business.getBusinesses(userId)
await api.editor.getStickers()
```

Full API documentation: [src/services/api.js](src/services/api.js)

## Project Files

- Main plan: `BRANDPILOT_PLAN.md`
- Deployment guide: `DEPLOYMENT.md`
- API service layer: `src/services/api.js`
- API configuration: `src/config/api.js`
- Sample integration: `src/components/CategoriesExample.jsx`
- Editor data format: `docs/editor-format.md`
- Release checklist: `docs/release-checklist.md`

## Current Features

✅ React + Vite web app scaffold  
✅ Professional landing/dashboard UI  
✅ Poster editor preview with phone mockup  
✅ 10 feature areas mapped (Auth, Home, Editor, Business, etc.)  
✅ 6 product modules (Template Studio, Brand Kit, Marketplace, etc.)  
✅ Backend API integration complete  
✅ Production build with .htaccess config  
✅ Cross-platform delivery plan (React Web → Capacitor → Android/iOS)
