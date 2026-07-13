import api from './axios';

export const processChatMessage = async (message, conversationId) => {
  const response = await api.post('/ai/chat', { message, conversationId });
  return response.data.data;
};

export const getSessions = async () => {
  const response = await api.get('/ai/sessions');
  return response.data.data;
};

export const getSessionDetails = async (id) => {
  const response = await api.get(`/ai/sessions/${id}`);
  return response.data.data;
};

export const escalateSession = async (id, reason = "User requested human agent") => {
  const response = await api.post(`/ai/escalate/${id}`, { reason });
  return response.data;
};
