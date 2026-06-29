import express from 'express';
import {
  getUserDashboard,
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
} from '../controllers/userController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect, authorize('user'));

router.get('/dashboard', getUserDashboard);
router.get('/notifications', getNotifications);
router.put('/notifications/:id/read', markNotificationRead);
router.put('/notifications/read-all', markAllNotificationsRead);

export default router;
