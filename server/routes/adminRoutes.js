import express from 'express';
import {
  getDashboard,
  getUsers,
  getMechanics,
  updateUser,
  deleteUser,
  createMechanic,
} from '../controllers/adminController.js';
import { protect, verifyAdmin } from '../middleware/auth.js';

const router = express.Router();

router.use(protect, verifyAdmin);

router.get('/dashboard', getDashboard);
router.get('/users', getUsers);
router.get('/mechanics', getMechanics);
router.post('/mechanics', createMechanic);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

export default router;
