import api from '../axios';

export const fetchProducts = async () => {
  const { data } = await api.get('/products');
  return data;
};

export const fetchProductById = async (id: string) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};

export const upsertProduct = async (payload: any) => {
  const { data } = await api.post('/products', payload);
  return data;
};
