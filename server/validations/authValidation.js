import { body } from 'express-validator';

const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export const signupValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').trim().isEmail().withMessage('Please provide a valid email'),
  body('mobile').trim().notEmpty().withMessage('Mobile number is required'),
  body('password')
    .matches(strongPassword)
    .withMessage('Password must be 8+ chars with uppercase, lowercase, number & special char'),
  body('confirmPassword').custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error('Passwords do not match');
    }
    return true;
  }),
  body('role')
    .optional()
    .isIn(['admin', 'mechanic', 'user'])
    .withMessage('Invalid role'),
];

export const loginValidation = [
  body('email').trim().isEmail().withMessage('Please provide a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
];

export const changePasswordValidation = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword')
    .matches(strongPassword)
    .withMessage('New password must be 8+ chars with uppercase, lowercase, number & special char'),
  body('confirmPassword').custom((value, { req }) => {
    if (value !== req.body.newPassword) {
      throw new Error('Passwords do not match');
    }
    return true;
  }),
];

export const updateProfileValidation = [
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
  body('mobile').optional().trim().notEmpty().withMessage('Mobile cannot be empty'),
  body('email').optional().trim().isEmail().withMessage('Please provide a valid email'),
];
