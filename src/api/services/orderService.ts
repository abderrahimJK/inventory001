import api from '../axios';

export const fetchOrders = async () => {
  const { data } = await api.get('/orders');
  return data;
};

export const fetchOrderById = async (id: string) => {
  const { data } = await api.get(`/orders/${id}`);
  return data;
};
