# BrandPilot Deployment Guide

## Deploy to public_html (Production)

BrandPilot is now connected to your existing SG Digital Poster backend at `https://panel.sumitgroups.com/`.

### Quick Deploy Steps

1. **Build for production:**
   ```bash
   npm run build
   ```

2. **Copy build files to public_html:**
   ```bash
   # Navigate to your public_html directory
   cd /path/to/public_html
   
   # Create BrandPilot folder (if it doesn't exist)
   mkdir -p brandpilot
   
   # Copy built files
   cp -r /Users/satishbohra/Personal\ Code/Sumit\ Groups/App/BrandPilot/dist/* brandpilot/
   ```

3. **Access your app:**
   ```
   https://yourdomain.com/brandpilot/
   ```

### Alternative: Direct Copy Command

From the BrandPilot directory:
```bash
npm run build && cp -r dist/* /path/to/your/public_html/brandpilot/
```

### Backend Connection Status

✅ **Connected to:** `https://panel.sumitgroups.com/`  
✅ **API Key:** Configured  
✅ **Endpoints:** All SG Digital Poster APIs mapped

### API Services Available

The following services are ready to use in your React components:

```javascript
import api from './services/api'

// Auth
await api.auth.login(email, password)
await api.auth.register(userData)

// Content
await api.content.getCategories()
await api.content.getFestivals()
await api.content.getPosts(festivalId, langId, ratio)

// Business
await api.business.getBusinesses(userId)
await api.business.addBusiness(businessData, logoFile)

// Editor
await api.editor.getStickers()
await api.editor.getFrames(ratio)

// Products
await api.product.getProducts()

// Subscriptions
await api.subscription.getPlans()

// Referrals
await api.referral.getReferralDetails(userId)

// And more...
```

### Example Component with API

```javascript
import { useState, useEffect } from 'react'
import api from './services/api'

function CategoriesPage() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await api.content.getCategories('1')
        setCategories(data.data || [])
      } catch (error) {
        console.error('Failed to load categories:', error)
      } finally {
        setLoading(false)
      }
    }
    loadCategories()
  }, [])

  if (loading) return <div>Loading...</div>

  return (
    <div>
      {categories.map(cat => (
        <div key={cat.id}>{cat.name}</div>
      ))}
    </div>
  )
}
```

### Testing API Connection

After deploying, you can test the API connection by opening the browser console and running:

```javascript
// Test in browser console
import('/services/api.js').then(({ contentService }) => {
  contentService.getCategories().then(data => console.log('Categories:', data))
})
```

### Environment Variables

The production build uses these environment variables (already configured):

- `VITE_API_BASE_URL`: https://panel.sumitgroups.com/
- `VITE_API_KEY`: 036a1d38e08642d184f8c5be7fb09346
- `VITE_APP_VERSION`: 3.0

### Troubleshooting

**CORS Issues:**
If you encounter CORS errors, ensure your backend server (`panel.sumitgroups.com`) allows requests from your domain.

**404 Errors:**
Make sure the `.htaccess` file is configured for React Router (if using client-side routing):

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /brandpilot/
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /brandpilot/index.html [L]
</IfModule>
```

### Next Steps

1. Deploy the built files to your public_html
2. Test the API endpoints from the live site
3. Implement authentication flow
4. Add real data to the dashboard components
5. Build out the poster editor with backend template data

### Support

If you need to change the API URL or key, edit:
- `src/config/api.js`
- `.env.production`

Then rebuild and redeploy.
