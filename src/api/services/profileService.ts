import api from '../axios';

export const fetchProfile = async () => {
  const { data } = await api.get('/me');
  return data;
};

export const updateProfile = async (payload: any) => {
  const { data } = await api.put('/me', payload);
  return data;
};
