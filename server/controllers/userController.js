import Vehicle from '../models/Vehicle.js';
import Booking from '../models/Booking.js';
import Notification from '../models/Notification.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getUserDashboard = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const [vehicles, upcomingServices, completedServices, notifications, recentActivity] =
    await Promise.all([
      Vehicle.find({ owner: userId, isActive: true }).sort('-createdAt').limit(5),
      Booking.find({
        user: userId,
        status: { $in: ['Pending', 'Accepted', 'In Progress'] },
      })
        .populate('vehicle', 'vehicleNumber brand model')
        .populate('assignedMechanic', 'name')
        .sort('preferredDate')
        .limit(5),
      Booking.find({ user: userId, status: 'Completed' })
        .populate('vehicle', 'vehicleNumber brand model')
        .sort('-completedAt')
        .limit(5),
      Notification.find({ user: userId }).sort('-createdAt').limit(10),
      Booking.find({ user: userId })
        .populate('vehicle', 'vehicleNumber')
        .sort('-updatedAt')
        .limit(5),
    ]);

  const stats = {
    totalVehicles: await Vehicle.countDocuments({ owner: userId, isActive: true }),
    upcomingServices: await Booking.countDocuments({
      user: userId,
      status: { $in: ['Pending', 'Accepted', 'In Progress'] },
    }),
    completedServices: await Booking.countDocuments({ user: userId, status: 'Completed' }),
    unreadNotifications: await Notification.countDocuments({ user: userId, isRead: false }),
  };

  res.json({
    success: true,
    data: { stats, vehicles, upcomingServices, completedServices, notifications, recentActivity },
  });
});

export const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id })
    .sort('-createdAt')
    .limit(50);

  res.json({ success: true, data: notifications });
});

export const markNotificationRead = asyncHandler(async (req, res) => {
  await Notification.findByIdAndUpdate(req.params.id, { isRead: true });
  res.json({ success: true, message: 'Notification marked as read' });
});

export const markAllNotificationsRead = asyncHandler(async (req, res) => {
  await Notification.updateMany({ user: req.user._id }, { isRead: true });
  res.json({ success: true, message: 'All notifications marked as read' });
});
