import api from './axios';

export const getPricingPlans = async () => {
  const response = await api.get('/pricing');
  return response.data.data;
};

export const getPublicPricingPlans = async () => {
  const response = await api.get('/pricing/public');
  return response.data.data;
};

export const createPricingPlan = async (data) => {
  const response = await api.post('/pricing', data);
  return response.data.data;
};

export const updatePricingPlan = async (id, data) => {
  const response = await api.put(`/pricing/${id}`, data);
  return response.data.data;
};

export const deletePricingPlan = async (id) => {
  const response = await api.delete(`/pricing/${id}`);
  return response.data;
};
