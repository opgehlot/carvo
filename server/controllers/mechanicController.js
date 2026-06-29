import Booking from '../models/Booking.js';
import User from '../models/User.js';
import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getMechanicDashboard = asyncHandler(async (req, res) => {
  const mechanicId = req.user._id;

  const [assignedVehicles, pendingCount, workingCount, completedCount, recentBookings] =
    await Promise.all([
      Booking.find({ assignedMechanic: mechanicId })
        .populate('vehicle')
        .populate('user', 'name email mobile')
        .sort('-createdAt'),
      Booking.countDocuments({ assignedMechanic: mechanicId, mechanicStatus: 'Pending' }),
      Booking.countDocuments({ assignedMechanic: mechanicId, mechanicStatus: 'Working' }),
      Booking.countDocuments({ assignedMechanic: mechanicId, mechanicStatus: 'Completed' }),
      Booking.find({ assignedMechanic: mechanicId })
        .populate('vehicle', 'vehicleNumber brand model')
        .populate('user', 'name')
        .sort('-updatedAt')
        .limit(5),
    ]);

  res.json({
    success: true,
    data: {
      stats: { pendingCount, workingCount, completedCount, total: assignedVehicles.length },
      assignedVehicles,
      recentBookings,
    },
  });
});

export const getMechanics = asyncHandler(async (req, res) => {
  const mechanics = await User.find({ role: 'mechanic', isActive: true }).select(
    'name email mobile specialization experience'
  );

  res.json({ success: true, data: mechanics });
});

export const updateMechanicProfile = asyncHandler(async (req, res) => {
  const mechanic = await User.findById(req.params.id);
  if (!mechanic || mechanic.role !== 'mechanic') {
    throw new ErrorResponse('Mechanic not found', 404);
  }

  if (mechanic._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new ErrorResponse('Not authorized', 403);
  }

  const { specialization, experience } = req.body;
  if (specialization !== undefined) mechanic.specialization = specialization;
  if (experience !== undefined) mechanic.experience = experience;

  await mechanic.save();

  res.json({ success: true, data: mechanic });
});
