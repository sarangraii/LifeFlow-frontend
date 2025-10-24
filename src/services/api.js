import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
};

export const donorAPI = {
  createProfile: (data) => api.post('/donors/profile', data),
  getProfile: () => api.get('/donors/profile'),
  updateProfile: (data) => api.put('/donors/profile', data),
  searchDonors: (params) => api.get('/donors/search', { params }),
  toggleAvailability: () => api.put('/donors/toggle-availability'),
};

export const requestAPI = {
  create: (data) => api.post('/requests', data),
  getAll: (params) => api.get('/requests', { params }),
  getMyRequests: () => api.get('/requests/my-requests'),
  update: (id, data) => api.put(`/requests/${id}`, data),
  delete: (id) => api.delete(`/requests/${id}`),
};

export const adminAPI = {
  getDonors: () => api.get('/admin/donors'),
  approveDonor: (userId) => api.put(`/admin/donors/${userId}/approve`),
  deleteDonor: (userId) => api.delete(`/admin/donors/${userId}`),
  getRequests: () => api.get('/admin/requests'),
  deleteRequest: (id) => api.delete(`/admin/requests/${id}`),
  getStats: () => api.get('/admin/stats'),
};

export default api;