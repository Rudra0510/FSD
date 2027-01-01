import { apiRequest } from '../../../utils/api';

export const complaintService = {
  list: (params) => apiRequest('/api/complaints', { params }),
  create: (payload) => apiRequest('/api/complaints', { method: 'POST', body: payload }),
  updateStatus: (id, payload) =>
    apiRequest(`/api/complaints/${id}/status`, { method: 'PATCH', body: payload }),
  remove: (id) => apiRequest(`/api/complaints/${id}`, { method: 'DELETE' }),
};
