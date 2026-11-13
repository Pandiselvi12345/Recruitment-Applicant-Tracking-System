import api from './api.js'
export const documentService = { getAll: () => api.get('/documents'), 
upload: (d) => api.post('/documents', d),
delete: (id) => api.delete(`/documents/${id}`) }

