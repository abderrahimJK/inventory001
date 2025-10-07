import api from '../axios';

export const login = async (email: string, password: string) => {
  const { data } = await api.post('/auth/login', { email, password });
  return data;
};

export const register = async (email: string, password: string) => {
  const { data } = await api.post('/auth/register', { email, password });
  return data;
};

export const resetPassword = async (email: string) => {
  const { data } = await api.post('/auth/reset-password', { email });
  return data;
};
