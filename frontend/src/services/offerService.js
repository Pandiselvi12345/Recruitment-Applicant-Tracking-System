import api from './api.js'
export const offerService = { getAll: () => api.get('/offers'), getById: (id) => api.get(`/offers/${id}`), create: (d) => api.post('/offers', d), approve: (id) => api.put(`/offers/${id}/approve`), send: (id) => api.put(`/offers/${id}/send`), respond: (id, d) => api.put(`/offers/${id}/respond?response=${d.response}`) }
