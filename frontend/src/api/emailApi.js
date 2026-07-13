import api from './axios';

export const getEmailTemplates = async () => {
  const response = await api.get('/emails/templates');
  return response.data.data;
};

export const createEmailTemplate = async (data) => {
  const response = await api.post('/emails/templates', data);
  return response.data.data;
};

export const updateEmailTemplate = async (id, data) => {
  const response = await api.put(`/emails/templates/${id}`, data);
  return response.data.data;
};

export const deleteEmailTemplate = async (id) => {
  const response = await api.delete(`/emails/templates/${id}`);
  return response.data;
};

export const getEmailCampaigns = async () => {
  const response = await api.get('/emails/campaigns');
  return response.data.data;
};

export const sendEmailCampaign = async (data) => {
  const response = await api.post('/emails/send', data);
  return response.data.data;
};

export const getEmailLogs = async () => {
  const response = await api.get('/emails/logs');
  return response.data.data;
};
