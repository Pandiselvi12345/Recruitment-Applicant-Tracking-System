import api from './api.js'
export const userService = { getAll: () => api.get('/users'), getById: (id) => api.get(`/users/${id}`), deactivate: (id) => api.put(`/admin/users/${id}/deactivate`), activate: (id) => api.put(`/admin/users/${id}/activate`) }
