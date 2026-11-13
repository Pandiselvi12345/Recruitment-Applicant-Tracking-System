import api from './api.js'
export const candidateService = { getAll: () => api.get('/candidates'), getById: (id) => api.get(`/candidates/${id}`), create: (d) => api.post('/candidates', d), update: (id, d) => api.put(`/candidates/${id}`, d), delete: (id) => api.delete(`/candidates/${id}`) }
