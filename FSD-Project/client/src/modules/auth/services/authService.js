import { apiRequest } from '../../../utils/api';

export const authService = {
  login: (credentials) => apiRequest('/api/auth/login', { method: 'POST', body: credentials }),
  register: (payload) => apiRequest('/api/auth/register', { method: 'POST', body: payload }),
  getMe: () => apiRequest('/api/auth/me'),
  updateProfile: (payload) => apiRequest('/api/auth/profile', { method: 'PATCH', body: payload }),
  changePassword: (payload) => apiRequest('/api/auth/password', { method: 'PATCH', body: payload }),
};
