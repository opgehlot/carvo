import api from './api';

export const userService = {
  getDashboard: () => api.get('/user/dashboard'),
  getNotifications: () => api.get('/user/notifications'),
  markNotificationRead: (id) => api.put(`/user/notifications/${id}/read`),
  markAllNotificationsRead: () => api.put('/user/notifications/read-all'),
};
