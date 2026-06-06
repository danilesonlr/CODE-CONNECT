const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const defaultHeaders = {
  'Content-Type': 'application/json',
}

const getAuthHeaders = () => {
  const token = localStorage.getItem('authToken')
  if (token) {
    return {
      ...defaultHeaders,
      Authorization: `Bearer ${token}`,
    }
  }
  return defaultHeaders
}

export const api = {
  // Auth endpoints
  async register(data) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify(data),
    })
    
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Registration failed')
    }
    
    return response.json()
  },

  async login(data) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify(data),
    })
    
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Login failed')
    }
    
    return response.json()
  },

  async getMe() {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: getAuthHeaders(),
    })
    
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to fetch user data')
    }
    
    return response.json()
  },
}
