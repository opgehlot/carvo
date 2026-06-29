import Vehicle from '../models/Vehicle.js';
import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import { createNotification } from '../utils/createNotification.js';

export const getVehicles = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    search = '',
    sortBy = 'createdAt',
    sortOrder = 'desc',
    fuelType,
    brand,
  } = req.query;

  const query = { isActive: true };

  if (req.user.role === 'user') {
    query.owner = req.user._id;
  }

  if (search) {
    query.$or = [
      { vehicleNumber: { $regex: search, $options: 'i' } },
      { ownerName: { $regex: search, $options: 'i' } },
      { brand: { $regex: search, $options: 'i' } },
      { model: { $regex: search, $options: 'i' } },
    ];
  }

  if (fuelType) query.fuelType = fuelType;
  if (brand) query.brand = { $regex: brand, $options: 'i' };

  const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };
  const skip = (parseInt(page) - 1) * parseInt(limit);

  const [vehicles, total] = await Promise.all([
    Vehicle.find(query)
      .populate('owner', 'name email mobile')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit)),
    Vehicle.countDocuments(query),
  ]);

  res.json({
    success: true,
    data: vehicles,
    pagination: {
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      limit: parseInt(limit),
    },
  });
});

export const getVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id).populate('owner', 'name email mobile');

  if (!vehicle || !vehicle.isActive) {
    throw new ErrorResponse('Vehicle not found', 404);
  }

  if (req.user.role === 'user' && vehicle.owner._id.toString() !== req.user._id.toString()) {
    throw new ErrorResponse('Not authorized', 403);
  }

  res.json({ success: true, data: vehicle });
});

export const createVehicle = asyncHandler(async (req, res) => {
  const vehicleData = { ...req.body, owner: req.user._id };

  if (req.file) {
    vehicleData.vehicleImage = `/uploads/vehicles/${req.file.filename}`;
  }

  const vehicle = await Vehicle.create(vehicleData);

  await createNotification({
    user: req.user._id,
    title: 'Vehicle Added',
    message: `Vehicle ${vehicle.vehicleNumber} has been added successfully.`,
    type: 'success',
  });

  res.status(201).json({
    success: true,
    message: 'Vehicle added successfully',
    data: vehicle,
  });
});

export const updateVehicle = asyncHandler(async (req, res) => {
  let vehicle = await Vehicle.findById(req.params.id);

  if (!vehicle || !vehicle.isActive) {
    throw new ErrorResponse('Vehicle not found', 404);
  }

  if (req.user.role === 'user' && vehicle.owner.toString() !== req.user._id.toString()) {
    throw new ErrorResponse('Not authorized', 403);
  }

  if (req.file) {
    req.body.vehicleImage = `/uploads/vehicles/${req.file.filename}`;
  }

  vehicle = await Vehicle.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.json({
    success: true,
    message: 'Vehicle updated successfully',
    data: vehicle,
  });
});

export const deleteVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);

  if (!vehicle || !vehicle.isActive) {
    throw new ErrorResponse('Vehicle not found', 404);
  }

  if (req.user.role === 'user' && vehicle.owner.toString() !== req.user._id.toString()) {
    throw new ErrorResponse('Not authorized', 403);
  }

  vehicle.isActive = false;
  await vehicle.save();

  await createNotification({
    user: req.user._id,
    title: 'Vehicle Deleted',
    message: `Vehicle ${vehicle.vehicleNumber} has been removed.`,
    type: 'warning',
  });

  res.json({
    success: true,
    message: 'Vehicle deleted successfully',
  });
});
