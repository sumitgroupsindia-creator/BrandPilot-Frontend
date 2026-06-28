// Custom React hook for API calls with loading and error states

import { useState, useCallback } from 'react'

export function useApi() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)

  const request = useCallback(async (apiFunction, ...args) => {
    setLoading(true)
    setError(null)
    
    try {
      const result = await apiFunction(...args)
      setData(result)
      return result
    } catch (err) {
      setError(err.message || 'An error occurred')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const reset = useCallback(() => {
    setLoading(false)
    setError(null)
    setData(null)
  }, [])

  return { loading, error, data, request, reset }
}

// Example usage:
// const { loading, error, data, request } = useApi()
// 
// const handleLogin = async () => {
//   try {
//     await request(authService.login, 'user@example.com', 'password')
//     // Handle success
//   } catch (err) {
//     // Handle error
//   }
// }
