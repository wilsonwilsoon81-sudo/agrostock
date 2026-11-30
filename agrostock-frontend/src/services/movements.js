import API from './api';

export const movementService = {
  getAll: async () => {
    const response = await API.get('/movements');
    return response.data;
  },

  create: async (movementData) => {
    const response = await API.post('/movements', movementData);
    return response.data;
  },

  delete: async (id) => {
    const response = await API.delete(`/movements/${id}`);
    return response.data;
  },
};
