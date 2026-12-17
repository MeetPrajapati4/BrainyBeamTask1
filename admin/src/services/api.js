import axios from 'axios'
import { readToken } from '../utils/session'

const api = axios.create({ baseURL: '/api', timeout: 8000 })
api.interceptors.request.use(config => {
  const token = readToken()
  if (token) config.headers.Authorization = 'Bearer ' + token
  return config
})

export const loadProfile = signal => api.get('/admin/me', { signal })
export const login = fields => api.post('/auth/admin/login', fields)
export const verifyCode = fields => api.post('/auth/admin/verify', fields)
