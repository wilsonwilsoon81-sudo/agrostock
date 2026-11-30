import API from './api';

export const authService = {
  register: async (userData) => {
    const response = await API.post('/auth/signup', userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await API.post('/auth/signin', credentials);
    return response.data;
  },

  getProfile: async () => {
    const response = await API.get('/auth/me');
    return response.data;
  },
};
