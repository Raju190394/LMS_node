import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // your Node.js backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add JWT token to headers if available
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token'); // store token on login
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, error => Promise.reject(error));

export default api;
