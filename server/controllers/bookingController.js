import Booking from '../models/Booking.js';
import Vehicle from '../models/Vehicle.js';
import User from '../models/User.js';
import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import { createNotification } from '../utils/createNotification.js';

export const createBooking = asyncHandler(async (req, res) => {
  const { vehicle, problemDescription, preferredDate, preferredTime } = req.body;

  const vehicleDoc = await Vehicle.findById(vehicle);
  if (!vehicleDoc || !vehicleDoc.isActive) {
    throw new ErrorResponse('Vehicle not found', 404);
  }

  if (vehicleDoc.owner.toString() !== req.user._id.toString()) {
    throw new ErrorResponse('Not authorized to book service for this vehicle', 403);
  }

  const images = req.files?.map((f) => `/uploads/services/${f.filename}`) || [];

  const booking = await Booking.create({
    vehicle,
    user: req.user._id,
    problemDescription,
    preferredDate,
    preferredTime,
    images,
  });

  const populated = await Booking.findById(booking._id)
    .populate('vehicle')
    .populate('user', 'name email');

  await createNotification({
    user: req.user._id,
    title: 'Service Booked',
    message: 'Your service request has been submitted successfully.',
    type: 'success',
  });

  const admins = await User.find({ role: 'admin', isActive: true });
  for (const admin of admins) {
    await createNotification({
      user: admin._id,
      title: 'New Service Request',
      message: `New booking from ${req.user.name}`,
      type: 'info',
    });
  }

  res.status(201).json({
    success: true,
    message: 'Service booked successfully',
    data: populated,
  });
});

export const getBookings = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status, search = '', sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

  const query = {};

  if (req.user.role === 'user') {
    query.user = req.user._id;
  } else if (req.user.role === 'mechanic') {
    query.assignedMechanic = req.user._id;
  }

  if (status) query.status = status;

  const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };
  const skip = (parseInt(page) - 1) * parseInt(limit);

  let bookings = await Booking.find(query)
    .populate('vehicle')
    .populate('user', 'name email mobile')
    .populate('assignedMechanic', 'name email mobile specialization')
    .sort(sort)
    .skip(skip)
    .limit(parseInt(limit));

  if (search) {
    const allBookings = await Booking.find(query)
      .populate('vehicle')
      .populate('user', 'name email mobile');
    bookings = allBookings.filter(
      (b) =>
        b.problemDescription?.toLowerCase().includes(search.toLowerCase()) ||
        b.vehicle?.vehicleNumber?.toLowerCase().includes(search.toLowerCase())
    );
  }

  const total = await Booking.countDocuments(query);

  res.json({
    success: true,
    data: bookings,
    pagination: {
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      limit: parseInt(limit),
    },
  });
});

export const getBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id)
    .populate('vehicle')
    .populate('user', 'name email mobile')
    .populate('assignedMechanic', 'name email mobile specialization');

  if (!booking) throw new ErrorResponse('Booking not found', 404);

  const isOwner = booking.user._id.toString() === req.user._id.toString();
  const isMechanic =
    booking.assignedMechanic &&
    booking.assignedMechanic._id.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isMechanic && !isAdmin) {
    throw new ErrorResponse('Not authorized', 403);
  }

  res.json({ success: true, data: booking });
});

export const updateBooking = asyncHandler(async (req, res) => {
  let booking = await Booking.findById(req.params.id);

  if (!booking) throw new ErrorResponse('Booking not found', 404);

  const isAdmin = req.user.role === 'admin';
  const isMechanic =
    booking.assignedMechanic?.toString() === req.user._id.toString();
  const isOwner = booking.user.toString() === req.user._id.toString();

  if (req.user.role === 'mechanic' && !isMechanic) {
    throw new ErrorResponse('Not authorized', 403);
  }

  if (req.user.role === 'user' && !isOwner) {
    throw new ErrorResponse('Not authorized', 403);
  }

  const { status, assignedMechanic, repairNotes, mechanicStatus, serviceCost } = req.body;

  if (isAdmin) {
    if (status) booking.status = status;
    if (assignedMechanic) {
      booking.assignedMechanic = assignedMechanic;
      booking.status = booking.status === 'Pending' ? 'Accepted' : booking.status;

      await createNotification({
        user: assignedMechanic,
        title: 'New Assignment',
        message: 'You have been assigned a new service request.',
        type: 'info',
      });
    }
    if (serviceCost !== undefined) booking.serviceCost = serviceCost;
  }

  if (isMechanic || isAdmin) {
    if (repairNotes !== undefined) booking.repairNotes = repairNotes;
    if (mechanicStatus) {
      booking.mechanicStatus = mechanicStatus;
      if (mechanicStatus === 'Working') booking.status = 'In Progress';
      if (mechanicStatus === 'Completed') {
        booking.status = 'Completed';
        booking.completedAt = new Date();
      }
    }
    if (req.files?.length) {
      const newImages = req.files.map((f) => `/uploads/services/${f.filename}`);
      booking.completedImages = [...booking.completedImages, ...newImages];
    }
  }

  if (isOwner && status === 'Cancelled') {
    booking.status = 'Cancelled';
  }

  await booking.save();

  const populated = await Booking.findById(booking._id)
    .populate('vehicle')
    .populate('user', 'name email mobile')
    .populate('assignedMechanic', 'name email mobile');

  await createNotification({
    user: booking.user,
    title: 'Booking Updated',
    message: `Your service status is now: ${booking.status}`,
    type: 'info',
  });

  res.json({
    success: true,
    message: 'Booking updated successfully',
    data: populated,
  });
});

export const deleteBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) throw new ErrorResponse('Booking not found', 404);

  if (req.user.role !== 'admin' && booking.user.toString() !== req.user._id.toString()) {
    throw new ErrorResponse('Not authorized', 403);
  }

  await booking.deleteOne();

  res.json({
    success: true,
    message: 'Booking deleted successfully',
  });
});
