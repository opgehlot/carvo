import api from './api';

export const mechanicService = {
  getDashboard: () => api.get('/mechanics/dashboard'),
  getAll: () => api.get('/mechanics'),
  update: (id, data) => api.put(`/mechanics/${id}`, data),
};
