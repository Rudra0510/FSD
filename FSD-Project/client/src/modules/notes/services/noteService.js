import { apiFetchBlob, apiRequest } from '../../../utils/api';

export const noteService = {
  list: (params) => apiRequest('/api/notes', { params }),
  upload: (formData) => apiRequest('/api/notes', { method: 'POST', body: formData }),
  remove: (id) => apiRequest(`/api/notes/${id}`, { method: 'DELETE' }),
  downloadBlob: (id) => apiFetchBlob(`/api/notes/${id}/download`),
  previewBlob: (id) => apiFetchBlob(`/api/notes/${id}/preview`),
};
