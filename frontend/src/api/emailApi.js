import api from './axios';

export const getEmailTemplates = async () => {
  try {
    const response = await api.get('/emails/templates');
    return response.data.data;
  } catch (error) {
    console.error('[API Error] getEmailTemplates:', error);
    throw new Error(error.response?.data?.message || 'Failed to fetch email templates');
  }
};

export const createEmailTemplate = async (data) => {
  try {
    const response = await api.post('/emails/templates', data);
    return response.data.data;
  } catch (error) {
    console.error('[API Error] createEmailTemplate:', error);
    throw new Error(error.response?.data?.message || 'Failed to create template');
  }
};

export const updateEmailTemplate = async (id, data) => {
  try {
    const response = await api.put(`/emails/templates/${id}`, data);
    return response.data.data;
  } catch (error) {
    console.error('[API Error] updateEmailTemplate:', error);
    throw new Error(error.response?.data?.message || 'Failed to update template');
  }
};

export const deleteEmailTemplate = async (id) => {
  try {
    const response = await api.delete(`/emails/templates/${id}`);
    return response.data;
  } catch (error) {
    console.error('[API Error] deleteEmailTemplate:', error);
    throw new Error(error.response?.data?.message || 'Failed to delete template');
  }
};

export const getEmailCampaigns = async () => {
  try {
    const response = await api.get('/emails/campaigns');
    return response.data.data;
  } catch (error) {
    console.error('[API Error] getEmailCampaigns:', error);
    throw new Error(error.response?.data?.message || 'Failed to fetch campaigns');
  }
};

export const sendEmailCampaign = async (data) => {
  try {
    const response = await api.post('/emails/send', data);
    return response.data.data;
  } catch (error) {
    console.error('[API Error] sendEmailCampaign:', error);
    throw new Error(error.response?.data?.message || 'Failed to send campaign');
  }
};

export const getEmailLogs = async () => {
  try {
    const response = await api.get('/emails/logs');
    return response.data.data;
  } catch (error) {
    console.error('[API Error] getEmailLogs:', error);
    throw new Error(error.response?.data?.message || 'Failed to fetch email logs');
  }
};
