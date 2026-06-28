// BrandPilot API Service Layer
// Connects to SG Digital Poster backend endpoints

import { buildEndpoint, getHeaders, getMultipartHeaders, API_CONFIG } from '../config/api'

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
    // Implement search logic based on your backend
    return apiRequest(`search?keyword=${keyword}`)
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
      formData.append(key, businessData[key])
    })
    if (logoFile) {
      formData.append('logo', logoFile)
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
      formData.append(key, businessData[key])
    })
    if (logoFile) {
      formData.append('logo', logoFile)
    }
    
    return apiRequest('update-business', {
      method: 'POST',
      body: formData,
      headers: {},
    })
  },
  
  // Delete business
  async deleteBusiness(businessId) {
    const formData = new FormData()
    formData.append('bussinessId', businessId)
    
    return apiRequest('delete-business', {
      method: 'POST',
      body: formData,
      headers: {},
    })
  },
  
  // Set default business
  async setDefaultBusiness(userId, businessId) {
    const formData = new FormData()
    formData.append('userId', userId)
    formData.append('bussinessId', businessId)
    
    return apiRequest('set-default-business', {
      method: 'POST',
      body: formData,
      headers: {},
    })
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
    const formData = new FormData()
    formData.append('key', keyword)
    
    return apiRequest('search-sticker', {
      method: 'POST',
      body: formData,
      headers: {},
    })
  },
  
  // Get frames by ratio
  async getFrames(ratio) {
    const formData = new FormData()
    formData.append('ratio', ratio)
    
    return apiRequest('poster-json', {
      method: 'POST',
      body: formData,
      headers: {},
    })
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
    const formData = new FormData()
    Object.keys(vcardData).forEach(key => {
      formData.append(key, vcardData[key])
    })
    if (imageFile) {
      formData.append('image', imageFile)
    }
    
    return apiRequest('profile-card', {
      method: 'POST',
      body: formData,
      headers: {},
    })
  },
  
  // Get VCards
  async getVCards() {
    return apiRequest('business-card-list')
  },
  
  // Upload profile card image
  async uploadImage(imageFile) {
    const formData = new FormData()
    formData.append('image', imageFile)
    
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
    const formData = new FormData()
    Object.keys(enquiryData).forEach(key => {
      formData.append(key, enquiryData[key])
    })
    
    return apiRequest('inquiry', {
      method: 'POST',
      body: formData,
      headers: {},
    })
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
    const formData = new FormData()
    formData.append('userId', userId)
    formData.append('code', couponCode)
    
    return apiRequest('coupon-code-validation', {
      method: 'POST',
      body: formData,
      headers: {},
    })
  },
  
  // Create payment
  async createPayment(paymentData) {
    const formData = new FormData()
    Object.keys(paymentData).forEach(key => {
      formData.append(key, paymentData[key])
    })
    
    return apiRequest('create-payment', {
      method: 'POST',
      body: formData,
      headers: {},
    })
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
    const formData = new FormData()
    Object.keys(requestData).forEach(key => {
      formData.append(key, requestData[key])
    })
    
    return apiRequest('withdraw-request', {
      method: 'POST',
      body: formData,
      headers: {},
    })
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
    const formData = new FormData()
    Object.keys(contactData).forEach(key => {
      formData.append(key, contactData[key])
    })
    
    return apiRequest('contact-massage', {
      method: 'POST',
      body: formData,
      headers: {},
    })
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
    const formData = new FormData()
    formData.append('userId', userId)
    Object.keys(profileData).forEach(key => {
      formData.append(key, profileData[key])
    })
    if (imageFile) {
      formData.append('profile', imageFile)
    }
    
    return apiRequest('profile-update', {
      method: 'POST',
      body: formData,
      headers: {},
    })
  },
  
  // Change password
  async changePassword(userId, oldPassword, newPassword) {
    const formData = new FormData()
    formData.append('userId', userId)
    formData.append('old_password', oldPassword)
    formData.append('password', newPassword)
    
    return apiRequest('change-password', {
      method: 'POST',
      body: formData,
      headers: {},
    })
  },
  
  // Delete account
  async deleteAccount(userId) {
    const formData = new FormData()
    formData.append('userId', userId)
    
    return apiRequest('user-account-delete', {
      method: 'POST',
      body: formData,
      headers: {},
    })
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
}
