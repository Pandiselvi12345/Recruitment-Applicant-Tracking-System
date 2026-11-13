import api from './api.js'
export const interviewService = { getAll: () => api.get('/interviews'), getById: (id) => api.get(`/interviews/${id}`), create: (d) => api.post('/interviews', d), update: (id, d) => api.put(`/interviews/${id}`, d) }
