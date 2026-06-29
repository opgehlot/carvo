import express from 'express';
import {
  getVehicles,
  getVehicle,
  createVehicle,
  updateVehicle,
  deleteVehicle,
} from '../controllers/vehicleController.js';
import { protect, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { vehicleValidation } from '../validations/vehicleValidation.js';
import { upload } from '../config/multer.js';

const router = express.Router();

router.use(protect);

router.get('/', getVehicles);
router.get('/:id', getVehicle);
router.post(
  '/',
  authorize('user', 'admin'),
  (req, res, next) => {
    req.uploadType = 'vehicle';
    next();
  },
  upload.single('vehicleImage'),
  vehicleValidation,
  validate,
  createVehicle
);
router.put(
  '/:id',
  authorize('user', 'admin'),
  (req, res, next) => {
    req.uploadType = 'vehicle';
    next();
  },
  upload.single('vehicleImage'),
  updateVehicle
);
router.delete('/:id', authorize('user', 'admin'), deleteVehicle);

export default router;
