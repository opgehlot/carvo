import User from '../models/User.js';
import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import { generateToken, sendTokenCookie } from '../utils/generateToken.js';
import { createNotification } from '../utils/createNotification.js';
import path from 'path';

export const signup = asyncHandler(async (req, res) => {
  const { name, email, mobile, password, role } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ErrorResponse('Email already registered', 400);
  }

  const allowedRole = role === 'mechanic' ? 'mechanic' : 'user';

  const user = await User.create({
    name,
    email,
    mobile,
    password,
    role: allowedRole,
  });

  const token = generateToken(user._id);
  sendTokenCookie(res, token);

  await createNotification({
    user: user._id,
    title: 'Welcome!',
    message: 'Your account has been created successfully.',
    type: 'success',
  });

  res.status(201).json({
    success: true,
    message: 'Signup successful',
    data: { user, token },
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new ErrorResponse('Invalid email or password', 401);
  }

  if (!user.isActive) {
    throw new ErrorResponse('Account has been deactivated', 401);
  }

  const token = generateToken(user._id);
  sendTokenCookie(res, token);

  user.password = undefined;

  res.json({
    success: true,
    message: 'Login successful',
    data: { user, token },
  });
});

export const logout = asyncHandler(async (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
  });

  res.json({
    success: true,
    message: 'Logged out successfully',
  });
});

export const getProfile = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: req.user,
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, email, mobile, specialization, experience } = req.body;

  const user = await User.findById(req.user._id);

  if (email && email !== user.email) {
    const existing = await User.findOne({ email });
    if (existing) throw new ErrorResponse('Email already in use', 400);
    user.email = email;
  }

  if (name) user.name = name;
  if (mobile) user.mobile = mobile;
  if (specialization !== undefined) user.specialization = specialization;
  if (experience !== undefined) user.experience = experience;

  if (req.file) {
    user.profilePicture = `/uploads/profiles/${req.file.filename}`;
  }

  await user.save();

  res.json({
    success: true,
    message: 'Profile updated successfully',
    data: user,
  });
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user._id).select('+password');
  const isMatch = await user.comparePassword(currentPassword);

  if (!isMatch) {
    throw new ErrorResponse('Current password is incorrect', 400);
  }

  user.password = newPassword;
  await user.save();

  const token = generateToken(user._id);
  sendTokenCookie(res, token);

  res.json({
    success: true,
    message: 'Password changed successfully',
  });
});
