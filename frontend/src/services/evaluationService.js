import api from './api.js'
export const evaluationService = { getAll: () => api.get('/evaluations'), create: (d) => api.post('/evaluations', d), getById: (id) => api.get(`/evaluations/${id}`) }
