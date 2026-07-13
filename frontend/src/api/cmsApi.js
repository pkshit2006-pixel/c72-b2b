import api from './axios';

export const getGlobalLayout = async () => {
  const response = await api.get('/cms/global');
  return response.data.data;
};

export const getPageBySlug = async (slug) => {
  const response = await api.get(`/cms/pages/${slug}`);
  return response.data.data;
};

// For Admin CMS (if needed later)
export const getAllPages = async () => {
  const response = await api.get('/cms/admin/pages');
  return response.data.data;
};

export const createPage = async (pageData) => {
  const response = await api.post('/cms/admin/pages', pageData);
  return response.data.data;
};

export const updatePage = async (slug, pageData) => {
  const response = await api.put(`/cms/admin/pages/${slug}`, pageData);
  return response.data.data;
};

export const deletePage = async (slug) => {
  const response = await api.delete(`/cms/admin/pages/${slug}`);
  return response.data.data;
};
