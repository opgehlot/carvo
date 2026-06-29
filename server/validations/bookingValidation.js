import { body } from 'express-validator';

export const bookingValidation = [
  body('vehicle').notEmpty().withMessage('Vehicle is required'),
  body('problemDescription').trim().notEmpty().withMessage('Problem description is required'),
  body('preferredDate').notEmpty().withMessage('Preferred date is required'),
  body('preferredTime').trim().notEmpty().withMessage('Preferred time is required'),
];

export const updateBookingValidation = [
  body('status')
    .optional()
    .isIn(['Pending', 'Accepted', 'In Progress', 'Completed', 'Cancelled'])
    .withMessage('Invalid status'),
  body('mechanicStatus')
    .optional()
    .isIn(['Pending', 'Working', 'Completed'])
    .withMessage('Invalid mechanic status'),
];
