import { body } from 'express-validator';

export const vehicleValidation = [
  body('vehicleNumber').trim().notEmpty().withMessage('Vehicle number is required'),
  body('ownerName').trim().notEmpty().withMessage('Owner name is required'),
  body('brand').trim().notEmpty().withMessage('Brand is required'),
  body('model').trim().notEmpty().withMessage('Model is required'),
  body('year').isInt({ min: 1900 }).withMessage('Valid year is required'),
  body('fuelType')
    .isIn(['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG', 'LPG'])
    .withMessage('Valid fuel type is required'),
  body('color').trim().notEmpty().withMessage('Color is required'),
  body('currentKm').optional().isFloat({ min: 0 }).withMessage('KM must be non-negative'),
];
