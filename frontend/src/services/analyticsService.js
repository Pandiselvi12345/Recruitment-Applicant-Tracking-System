import api from './api.js'
export const analyticsService = { getSummary: () => api.get('/analytics/summary'), getFunnel: () => api.get('/analytics/funnel'), getTrends: () => api.get('/analytics/trends') }
