import axios from 'axios'
import { storage } from '../utils/storage.js'

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api' })

api.interceptors.request.use((config) => {
  const token = storage.getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) { storage.clear(); window.location.href = '/login' }
    return Promise.reject(err)
  }
)

export default api
