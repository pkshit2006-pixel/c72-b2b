import api from './axios';

export const getDashboardMetrics = async () => {
  const response = await api.get('/admin/analytics/dashboard');
  return response.data.data;
};

export const getGrowthAnalytics = async (period = 'monthly') => {
  const response = await api.get(`/admin/analytics/growth?period=${period}`);
  return response.data.data;
};

export const getBusinessIntelligence = async () => {
  const response = await api.get('/admin/analytics/business-intelligence');
  return response.data.data;
};

export const getServiceAnalytics = async () => {
  const response = await api.get('/admin/analytics/services');
  return response.data.data;
};

export const getSystemAnalytics = async () => {
  const response = await api.get('/admin/analytics/system');
  return response.data.data;
};

export const exportAnalyticsData = async (format = 'json') => {
  const response = await api.get(`/admin/analytics/export?format=${format}`, { responseType: 'blob' });
  return response.data;
};
