import api from './api.js'
export const applicationService = { getAll: () => api.get('/applications'), getById: (id) => api.get(`/applications/${id}`), create: (d) => api.post('/applications', d), move: (id, stage) => api.put(`/applications/${id}/move`, { stage }) }
