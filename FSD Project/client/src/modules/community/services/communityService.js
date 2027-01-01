import { apiRequest } from '../../../utils/api';

export const communityService = {
  list: (params) => apiRequest('/api/community', { params }),
  create: (payload) => apiRequest('/api/community', { method: 'POST', body: payload }),
  update: (id, payload) =>
    apiRequest(`/api/community/${id}`, { method: 'PATCH', body: payload }),
  remove: (id) => apiRequest(`/api/community/${id}`, { method: 'DELETE' }),
  toggleLike: (id) => apiRequest(`/api/community/${id}/like`, { method: 'PATCH' }),
  addComment: (id, text) =>
    apiRequest(`/api/community/${id}/comments`, { method: 'POST', body: { text } }),
  deleteComment: (postId, commentId) =>
    apiRequest(`/api/community/${postId}/comments/${commentId}`, { method: 'DELETE' }),
};
