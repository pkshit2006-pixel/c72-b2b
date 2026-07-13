const BASE_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/services`;

export const getServices = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};

export const getServiceById = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`);
  return res.json();
};

export const getAllAdminServices = async (token) => {
  const res = await fetch(`${BASE_URL}/admin/list?limit=1000`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
};

export const createService = async (data, token) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  const dataJson = await res.json();
  if (!res.ok) throw new Error(dataJson.message || 'Failed to create service');
  return dataJson;
};

export const updateService = async (id, data, token) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  const dataJson = await res.json();
  if (!res.ok) throw new Error(dataJson.message || 'Failed to update service');
  return dataJson;
};

export const deleteService = async (id, token) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};