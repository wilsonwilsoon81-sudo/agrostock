import API from './api';

export const productService = {
  getAll: async () => {
    const response = await API.get('/products');
    return response.data;
  },

  create: async (productData) => {
    const response = await API.post('/products', productData);
    return response.data;
  },

  update: async (id, productData) => {
    const response = await API.put(`/products/${id}`, productData);
    return response.data;
  },

  delete: async (id) => {
    const response = await API.delete(`/products/${id}`);
    return response.data;
  },
};
