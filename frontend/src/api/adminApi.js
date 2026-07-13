import api from './axios';

export const getDashboardMetrics = async () => {
  const response = await api.get('/admin/overview');
  return response.data.data;
};

export const getRecentActivity = async (limit = 10) => {
  const response = await api.get(`/admin/activity?limit=${limit}`);
  return response.data.data;
};

export const getGlobalSettings = async () => {
  const response = await api.get('/admin/settings');
  return response.data.data;
};

export const updateGlobalSettings = async (settingsData) => {
  const response = await api.put('/admin/settings', settingsData);
  return response.data.data;
};
