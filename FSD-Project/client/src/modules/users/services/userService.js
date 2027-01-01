import { apiRequest } from '../../../utils/api';

export const userService = {
  list: (params) => apiRequest('/api/users', { params }),
  updateRole: (id, role) =>
    apiRequest(`/api/users/${id}/role`, { method: 'PATCH', body: { role } }),
};
