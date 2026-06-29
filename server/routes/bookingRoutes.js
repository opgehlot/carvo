import express from 'express';
import {
  createBooking,
  getBookings,
  getBooking,
  updateBooking,
  deleteBooking,
} from '../controllers/bookingController.js';
import { protect, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { bookingValidation, updateBookingValidation } from '../validations/bookingValidation.js';
import { upload } from '../config/multer.js';

const router = express.Router();

router.use(protect);

router.post(
  '/',
  authorize('user'),
  upload.array('images', 5),
  bookingValidation,
  validate,
  createBooking
);
router.get('/', getBookings);
router.get('/:id', getBooking);
router.put(
  '/:id',
  authorize('admin', 'mechanic', 'user'),
  upload.array('completedImages', 5),
  updateBookingValidation,
  validate,
  updateBooking
);
router.delete('/:id', authorize('admin', 'user'), deleteBooking);

export default router;
