// Sample component demonstrating API integration
// Shows how to fetch and display categories from backend

import { useState, useEffect } from 'react'
import api from '../services/api'
import '../App.css'

export default function CategoriesExample() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadCategories()
  }, [])

  async function loadCategories() {
    try {
      setLoading(true)
      setError(null)
      
      const response = await api.content.getCategories('1')
      console.log('API Response:', response)
      
      // Backend returns: { success: true, data: [...], message: '...' }
      if (response.success && response.data) {
        setCategories(response.data)
      }
    } catch (err) {
      console.error('Failed to load categories:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <div className="loading-spinner">Loading categories from backend...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <div className="error-message">
          <p>Error: {error}</p>
          <button onClick={loadCategories}>Retry</button>
        </div>
      </div>
    )
  }

  return (
    <section style={{ padding: '40px 24px', maxWidth: '1180px', margin: '0 auto' }}>
      <h2>Categories from Backend API</h2>
      <p>Connected to: <code>https://panel.sumitgroups.com/</code></p>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '16px',
        marginTop: '24px'
      }}>
        {categories.length > 0 ? (
          categories.map((category) => (
            <article
              key={category.id}
              style={{
                padding: '20px',
                border: '1px solid rgba(18, 33, 31, 0.1)',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.78)',
                boxShadow: '0 24px 70px rgba(34, 56, 52, 0.1)',
              }}
            >
              {category.image && (
                <img
                  src={category.image}
                  alt={category.name}
                  style={{
                    width: '100%',
                    height: '120px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginBottom: '12px'
                  }}
                />
              )}
              <h3 style={{ margin: '0 0 8px', fontSize: '16px' }}>
                {category.name}
              </h3>
              {category.post_count && (
                <small style={{ color: '#52625f' }}>
                  {category.post_count} posts
                </small>
              )}
            </article>
          ))
        ) : (
          <p>No categories found</p>
        )}
      </div>

      <div style={{ marginTop: '40px', padding: '20px', background: '#f8f2e7', borderRadius: '8px' }}>
        <h3>API Test Actions:</h3>
        <div style={{ display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap' }}>
          <button onClick={async () => {
            try {
              const data = await api.content.getFestivals('1')
              console.log('Festivals:', data)
              alert(`Loaded ${data.data?.length || 0} festivals. Check console for details.`)
            } catch (err) {
              alert('Error: ' + err.message)
            }
          }}>
            Test Festivals API
          </button>

          <button onClick={async () => {
            try {
              const data = await api.content.getHomeData()
              console.log('Home Data:', data)
              alert('Home data loaded. Check console for details.')
            } catch (err) {
              alert('Error: ' + err.message)
            }
          }}>
            Test Home Data API
          </button>

          <button onClick={async () => {
            try {
              const data = await api.editor.getStickers()
              console.log('Stickers:', data)
              alert(`Loaded ${data.data?.length || 0} sticker categories. Check console for details.`)
            } catch (err) {
              alert('Error: ' + err.message)
            }
          }}>
            Test Stickers API
          </button>

          <button onClick={async () => {
            try {
              const data = await api.subscription.getPlans()
              console.log('Subscription Plans:', data)
              alert(`Loaded ${data.data?.length || 0} plans. Check console for details.`)
            } catch (err) {
              alert('Error: ' + err.message)
            }
          }}>
            Test Subscription API
          </button>
        </div>
      </div>
    </section>
  )
}
