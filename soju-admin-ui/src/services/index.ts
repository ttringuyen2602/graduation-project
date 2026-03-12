import axios from 'axios'

// Create an axios instance with base configuration
export const api = axios.create({
  baseURL: '/soju-admin-service',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000
})

// Add request interceptor to include auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
