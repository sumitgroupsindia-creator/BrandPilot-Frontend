// BrandPilot API Configuration
// Connects to existing SG Digital Poster backend

export const API_CONFIG = {
  // Backend base URL (override with VITE_API_BASE_URL in .env.local)
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://panel.sumitgroups.com/',

  // Public API base URL for routes that do not use legacy API key prefix (e.g., /api/generate-image)
  AI_BASE_URL: import.meta.env.VITE_AI_API_BASE_URL || import.meta.env.VITE_API_BASE_URL || 'https://panel.sumitgroups.com/',
  
  // API key/prefix (override with VITE_API_KEY in .env.local)
  API_KEY: import.meta.env.VITE_API_KEY || '036a1d38e08642d184f8c5be7fb09346',
  
  // App version
  APP_VERSION: import.meta.env.VITE_APP_VERSION || '3.0',
  
  // Request timeout
  TIMEOUT: 100000,
  
  // Pagination limit
  LIMIT: 12,
}

// API endpoint builder
export const buildEndpoint = (path) => {
  return `${API_CONFIG.BASE_URL}${API_CONFIG.API_KEY}/${path}`
}

// Public endpoint builder (no API key prefix)
export const buildPublicEndpoint = (path) => {
  const base = API_CONFIG.AI_BASE_URL.endsWith('/') ? API_CONFIG.AI_BASE_URL : `${API_CONFIG.AI_BASE_URL}/`
  const cleanPath = path.startsWith('/') ? path.slice(1) : path
  return `${base}${cleanPath}`
}

// Common headers
export const getHeaders = (options = {}) => {
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...options,
  }
}

// Multipart headers for file upload
export const getMultipartHeaders = () => {
  return {
    'Accept': 'application/json',
    // Content-Type will be set automatically by FormData
  }
}
