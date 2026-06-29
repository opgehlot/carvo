import User from '../models/User.js';
import Booking from '../models/Booking.js';
import Vehicle from '../models/Vehicle.js';
import Notification from '../models/Notification.js';
import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getDashboard = asyncHandler(async (req, res) => {
  const [
    totalUsers,
    totalMechanics,
    totalVehicles,
    pendingServices,
    completedServices,
    inProgressServices,
    recentBookings,
    recentUsers,
    monthlyServices,
    vehicleTypes,
    mechanicPerformance,
  ] = await Promise.all([
    User.countDocuments({ role: 'user', isActive: true }),
    User.countDocuments({ role: 'mechanic', isActive: true }),
    Vehicle.countDocuments({ isActive: true }),
    Booking.countDocuments({ status: 'Pending' }),
    Booking.countDocuments({ status: 'Completed' }),
    Booking.countDocuments({ status: 'In Progress' }),
    Booking.find()
      .populate('vehicle', 'vehicleNumber brand model')
      .populate('user', 'name')
      .populate('assignedMechanic', 'name')
      .sort('-createdAt')
      .limit(10),
    User.find({ role: 'user' }).sort('-createdAt').limit(5).select('name email createdAt'),
    Booking.aggregate([
      {
        $match: {
          createdAt: { $gte: new Date(new Date().setMonth(new Date().getMonth() - 11)) },
        },
      },
      {
        $group: {
          _id: { $month: '$createdAt' },
          count: { $sum: 1 },
          revenue: { $sum: '$serviceCost' },
        },
      },
      { $sort: { _id: 1 } },
    ]),
    Vehicle.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$fuelType', count: { $sum: 1 } } },
    ]),
    Booking.aggregate([
      { $match: { status: 'Completed', assignedMechanic: { $ne: null } } },
      {
        $group: {
          _id: '$assignedMechanic',
          completed: { $sum: 1 },
          revenue: { $sum: '$serviceCost' },
        },
      },
      { $sort: { completed: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'mechanic',
        },
      },
      { $unwind: '$mechanic' },
      {
        $project: {
          name: '$mechanic.name',
          completed: 1,
          revenue: 1,
        },
      },
    ]),
  ]);

  const revenue = await Booking.aggregate([
    { $match: { status: 'Completed' } },
    { $group: { _id: null, total: { $sum: '$serviceCost' } } },
  ]);

  res.json({
    success: true,
    data: {
      stats: {
        totalUsers,
        totalMechanics,
        totalVehicles,
        pendingServices,
        completedServices,
        inProgressServices,
        revenue: revenue[0]?.total || 0,
      },
      recentBookings,
      recentUsers,
      charts: {
        monthlyServices,
        vehicleTypes,
        mechanicPerformance,
      },
    },
  });
});

export const getUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, search = '', role } = req.query;
  const query = { isActive: true };

  if (role) query.role = role;
  else query.role = { $in: ['user', 'admin'] };

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const [users, total] = await Promise.all([
    User.find(query).sort('-createdAt').skip(skip).limit(parseInt(limit)),
    User.countDocuments(query),
  ]);

  res.json({
    success: true,
    data: users,
    pagination: { total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) },
  });
});

export const getMechanics = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, search = '' } = req.query;
  const query = { role: 'mechanic', isActive: true };

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { specialization: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const [mechanics, total] = await Promise.all([
    User.find(query).sort('-createdAt').skip(skip).limit(parseInt(limit)),
    User.countDocuments(query),
  ]);

  res.json({
    success: true,
    data: mechanics,
    pagination: { total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) },
  });
});

export const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new ErrorResponse('User not found', 404);

  const { name, email, mobile, role, isActive } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;
  if (mobile) user.mobile = mobile;
  if (role && ['user', 'mechanic', 'admin'].includes(role)) user.role = role;
  if (isActive !== undefined) user.isActive = isActive;

  await user.save();

  res.json({ success: true, message: 'User updated', data: user });
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new ErrorResponse('User not found', 404);

  user.isActive = false;
  await user.save();

  res.json({ success: true, message: 'User deactivated' });
});

export const createMechanic = asyncHandler(async (req, res) => {
  const { name, email, mobile, password, specialization, experience } = req.body;

  const existing = await User.findOne({ email });
  if (existing) throw new ErrorResponse('Email already exists', 400);

  const mechanic = await User.create({
    name,
    email,
    mobile,
    password,
    role: 'mechanic',
    specialization: specialization || '',
    experience: experience || 0,
  });

  res.status(201).json({
    success: true,
    message: 'Mechanic created successfully',
    data: mechanic,
  });
});
