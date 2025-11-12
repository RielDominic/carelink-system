import express from 'express';
import {
  getAllCaregivers,
  getCaregiverById,
  createCaregiver,
  updateCaregiver,
  deleteCaregiver,
  getCaregiversByStatus,
  getCaregiverStats,
} from '../controllers/caregiversController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllCaregivers);
router.get('/stats', getCaregiverStats);
router.get('/status/:status', getCaregiversByStatus);
router.get('/:id', getCaregiverById);

// Protected routes
router.post('/', protect, createCaregiver);
router.put('/:id', protect, updateCaregiver);
router.delete('/:id', protect, deleteCaregiver);

export default router;
