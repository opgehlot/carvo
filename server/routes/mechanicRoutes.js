import express from 'express';
import {
  getMechanicDashboard,
  getMechanics,
  updateMechanicProfile,
} from '../controllers/mechanicController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/dashboard', authorize('mechanic'), getMechanicDashboard);
router.get('/', authorize('admin'), getMechanics);
router.put('/:id', authorize('mechanic', 'admin'), updateMechanicProfile);

export default router;
