import express from 'express';
import {
  signup,
  login,
  logout,
  getProfile,
  updateProfile,
  changePassword,
} from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  signupValidation,
  loginValidation,
  changePasswordValidation,
  updateProfileValidation,
} from '../validations/authValidation.js';
import { upload } from '../config/multer.js';

const router = express.Router();

router.post('/signup', signupValidation, validate, signup);
router.post('/login', loginValidation, validate, login);
router.post('/logout', protect, logout);
router.get('/profile', protect, getProfile);
router.put(
  '/profile',
  protect,
  (req, res, next) => {
    req.uploadType = 'profile';
    next();
  },
  upload.single('profilePicture'),
  updateProfileValidation,
  validate,
  updateProfile
);
router.put('/change-password', protect, changePasswordValidation, validate, changePassword);

export default router;
