import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.example.com',
});

api.interceptors.request.use(async config => {
  // Attach token here if available
  return config;
});

api.interceptors.response.use(
  response => response,
  error => {
    // Handle global errors
    return Promise.reject(error);
  },
);

export default api;
