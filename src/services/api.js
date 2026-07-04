// BrandPilot API Service Layer
// Connects to SG Digital Poster backend endpoints

import { buildEndpoint, buildPublicEndpoint, getHeaders } from '../config/api'

function sanitizePayload(payload = {}) {
  return Object.fromEntries(
    Object.entries(payload).filter(([, value]) => value !== undefined && value !== null && value !== ''),
  )
}

function createFormData(payload = {}) {
  const formData = new FormData()
  Object.entries(payload).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return
    formData.append(key, value)
  })
  return formData
}

async function postJson(endpoint, payload = {}) {
  return apiRequest(endpoint, {
    method: 'POST',
    body: JSON.stringify(sanitizePayload(payload)),
  })
}

// Generic API request handler
async function apiRequest(endpoint, options = {}) {
  const url = buildEndpoint(endpoint)

  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData
  const headers = isFormData
    ? { Accept: 'application/json', ...(options.headers || {}) }
    : getHeaders(options.headers)

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    })

    const text = await response.text()
    let data
    try {
      data = text ? JSON.parse(text) : {}
    } catch {
      const snippet = text.slice(0, 200)
      throw new Error(
        response.ok
          ? `Invalid JSON response from server: ${snippet}`
          : `Request failed (${response.status}): ${snippet || response.statusText}`,
      )
    }

    if (!response.ok) {
      throw new Error(data?.message || `Request failed (${response.status})`)
    }

    return data
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

async function publicApiRequest(path, options = {}) {
  const url = buildPublicEndpoint(path)
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData
  const headers = isFormData
    ? { Accept: 'application/json', ...(options.headers || {}) }
    : getHeaders(options.headers)

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    })

    const text = await response.text()
    let data
    try {
      data = text ? JSON.parse(text) : {}
    } catch {
      const snippet = text.slice(0, 200)
      throw new Error(
        response.ok
          ? `Invalid JSON response from server: ${snippet}`
          : `Request failed (${response.status}): ${snippet || response.statusText}`,
      )
    }

    if (!response.ok) {
      throw new Error(data?.message || `Request failed (${response.status})`)
    }

    return data
  } catch (error) {
    console.error('Public API Error:', error)
    throw error
  }
}

// Auth Services
export const authService = {
  // User login
  async login(email, password) {
    return apiRequest('login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },

  // User registration
  async register(userData) {
    // Registration backend accepts an optional `image` file → use multipart
    const formData = new FormData()
    Object.keys(userData).forEach(key => {
      formData.append(key, userData[key])
    })

    return apiRequest('registration', {
      method: 'POST',
      body: formData,
    })
  },

  // Forgot password
  async forgotPassword(email) {
    return apiRequest('forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    })
  },
  
  // Get user by ID
  async getUserById(userId) {
    return apiRequest(`user?id=${userId}`)
  },
}

// Content Services
export const contentService = {
  // Get categories
  async getCategories(page = '1') {
    return apiRequest(`category?page=${page}`)
  },
  
  // Get festivals
  async getFestivals(page = '1') {
    return apiRequest(`festival?page=${page}`)
  },
  
  // Get posts by category/festival
  async getPosts(festivalId, languageId, ratioType, page = '1') {
    return apiRequest(`get-post?id=${festivalId}&langId=${languageId}&type=${ratioType}&page=${page}`)
  },
  
  // Get news
  async getNews(page = '1') {
    return apiRequest(`news?page=${page}`)
  },
  
  // Get stories
  async getStories() {
    return apiRequest('story')
  },
  
  // Get home data
  async getHomeData() {
    return apiRequest('get-home-data')
  },
  
  // Get custom categories
  async getCustomCategories(page = '1') {
    return apiRequest(`custom-category?page=${page}`)
  },
  
  // Get custom posts
  async getCustomPosts(customId) {
    return apiRequest(`custom-frame?id=${customId}`)
  },
  
  // Search
  async search(keyword) {
    return postJson('search', { keyword })
  },
}

// Business Services
export const businessService = {
  // Get user businesses
  async getBusinesses(userId) {
    return apiRequest(`business?userId=${userId}`)
  },
  
  // Add business
  async addBusiness(businessData, logoFile) {
    const formData = new FormData()
    Object.keys(businessData).forEach(key => {
      const value = businessData[key]
      if (value === undefined || value === null || value === '') return
      formData.append(key, value)
    })
    if (logoFile) {
      formData.append('bussinessImage', logoFile)
    }
    
    return apiRequest('add-business', {
      method: 'POST',
      body: formData,
      headers: {},
    })
  },
  
  // Update business
  async updateBusiness(businessData, logoFile) {
    const formData = new FormData()
    Object.keys(businessData).forEach(key => {
      const value = businessData[key]
      if (value === undefined || value === null || value === '') return
      formData.append(key, value)
    })
    if (logoFile) {
      formData.append('bussinessImage', logoFile)
    }
    
    return apiRequest('update-business', {
      method: 'POST',
      body: formData,
      headers: {},
    })
  },
  
  // Delete business
  async deleteBusiness(businessId) {
    return postJson('delete-business', { bussinessId: businessId })
  },
  
  // Set default business
  async setDefaultBusiness(userId, businessId) {
    return postJson('set-default-business', { userId, bussinessId: businessId })
  },
  
  // Get business categories
  async getBusinessCategories() {
    return apiRequest('business-category')
  },
  
  // Get business posts
  async getBusinessPosts(categoryId) {
    return apiRequest(`business-frame?id=${categoryId}`)
  },
}

// Editor Services
export const editorService = {
  // Get stickers
  async getStickers() {
    return apiRequest('get-sticker')
  },
  
  // Search stickers
  async searchStickers(keyword) {
    return postJson('search-sticker', { keyword })
  },
  
  // Get frames by ratio
  async getFrames(ratio) {
    return postJson('poster-json', { ratio })
  },
  
  // Get languages
  async getLanguages() {
    return apiRequest('language')
  },
}

// VCard Services
export const vcardService = {
  // Create VCard
  async createVCard(vcardData, imageFile) {
    const payload = { ...vcardData }
    if (imageFile) {
      const upload = await this.uploadImage(imageFile)
      payload.image = upload?.url || ''
    }

    return postJson('profile-card', payload)
  },
  
  // Get VCards
  async getVCards() {
    return apiRequest('business-card-list')
  },
  
  // Upload profile card image
  async uploadImage(imageFile) {
    const formData = new FormData()
    formData.append('profile_image', imageFile)
    
    return apiRequest('profile-card-image-upload', {
      method: 'POST',
      body: formData,
      headers: {},
    })
  },
}

// Product Services
export const productService = {
  // Get products
  async getProducts() {
    return apiRequest('product')
  },
  
  // Send enquiry
  async sendEnquiry(enquiryData) {
    return postJson('inquiry', enquiryData)
  },
}

// Subscription Services
export const subscriptionService = {
  // Get subscription plans
  async getPlans() {
    return apiRequest('subscription-plan')
  },
  
  // Validate coupon
  async validateCoupon(userId, couponCode) {
    return postJson('coupon-code-validation', { userId, code: couponCode })
  },
  
  // Create payment
  async createPayment(paymentData) {
    return postJson('create-payment', paymentData)
  },
}

// Referral Services
export const referralService = {
  // Get referral details
  async getReferralDetails(userId) {
    return apiRequest(`referral-detail?userId=${userId}`)
  },
  
  // Send withdraw request
  async sendWithdrawRequest(requestData) {
    return postJson('withdraw-request', requestData)
  },
}

// App Services
export const appService = {
  // Get app info
  async getAppInfo() {
    return apiRequest('app-about')
  },
  
  // Get contact subjects
  async getContactSubjects() {
    return apiRequest('contact-subject')
  },
  
  // Send contact message
  async sendContact(contactData) {
    return postJson('contact-massage', contactData)
  },

  // Backward-compatible alias used in existing screens.
  async contactUs(contactData) {
    return this.sendContact(contactData)
  },

  // Fetch HTML policy pages served by backend.
  async getPolicy(type = 'privacy') {
    const map = {
      privacy: 'privacy-policy',
      refund: 'refund-policy',
      terms: 'terms-condition',
      deletion: 'account-deletion-policy',
    }
    const path = map[type] || map.privacy
    const url = buildPublicEndpoint(path)
    const response = await fetch(url, { headers: { Accept: 'text/html' } })
    const content = await response.text()
    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`)
    }
    return { content }
  },
  
  // Get user custom frames
  async getUserFrames(userId) {
    return apiRequest(`user-custom-frame?userId=${userId}`)
  },
  
  // Get videos
  async getVideos(id, type) {
    return apiRequest(`get-video?id=${id}&type=${type}`)
  },
}

// Profile Services
export const profileService = {
  // Update profile
  async updateProfile(userId, profileData, imageFile) {
    const payload = {
      userId,
      ...profileData,
      mobile_no: profileData?.mobile_no ?? profileData?.mobile ?? profileData?.phone,
    }

    if (imageFile) {
      const formData = createFormData(payload)
      formData.append('image', imageFile)

      return apiRequest('profile-update', {
        method: 'POST',
        body: formData,
        headers: {},
      })
    }

    return postJson('profile-update', payload)
  },

  // Backward-compatible alias used in existing screens.
  async update(userId, profileData, imageFile) {
    return this.updateProfile(userId, profileData, imageFile)
  },
  
  // Change password
  async changePassword(userId, oldPassword, newPassword) {
    return postJson('change-password', {
      userId,
      old_password: oldPassword,
      password: newPassword,
    })
  },
  
  // Delete account
  async deleteAccount(userId) {
    return postJson('user-account-delete', { userId })
  },
}

// AI Generation Services (Fal pipeline)
export const aiService = {
  async generateImage(prompt) {
    return publicApiRequest('api/generate-image', {
      method: 'POST',
      body: JSON.stringify({ prompt }),
    })
  },

  async generateVideo({ imageFile, imageUrl, prompt, duration = 5 }) {
    if (imageFile) {
      const formData = new FormData()
      formData.append('image', imageFile)
      formData.append('prompt', prompt)
      formData.append('duration', String(duration))

      return publicApiRequest('api/generate-video', {
        method: 'POST',
        body: formData,
        headers: {},
      })
    }

    return publicApiRequest('api/generate-video', {
      method: 'POST',
      body: JSON.stringify({
        image_url: imageUrl,
        prompt,
        duration,
      }),
    })
  },

  async getVideoStatus(taskId) {
    return publicApiRequest(`api/video-status/${encodeURIComponent(taskId)}`)
  },
}

export default {
  auth: authService,
  content: contentService,
  business: businessService,
  editor: editorService,
  vcard: vcardService,
  product: productService,
  subscription: subscriptionService,
  referral: referralService,
  app: appService,
  profile: profileService,
  ai: aiService,
}
