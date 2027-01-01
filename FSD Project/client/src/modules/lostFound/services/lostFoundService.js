import { apiRequest } from '../../../utils/api';

export const lostFoundService = {
  list: (params) => apiRequest('/api/lost-found', { params }),
  getContact: (id) => apiRequest(`/api/lost-found/${id}/contact`),
  create: (formData) => apiRequest('/api/lost-found', { method: 'POST', body: formData }),
  updateStatus: (id, status) =>
    apiRequest(`/api/lost-found/${id}/status`, { method: 'PATCH', body: { status } }),
  remove: (id) => apiRequest(`/api/lost-found/${id}`, { method: 'DELETE' }),
};
