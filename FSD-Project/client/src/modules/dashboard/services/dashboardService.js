import { apiRequest } from '../../../utils/api';

export const dashboardService = {
  getSummary: () => apiRequest('/api/dashboard/summary'),
};
