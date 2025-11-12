import express from 'express';
import {
  getAllSeniors,
  getSeniorById,
  createSenior,
  updateSenior,
  deleteSenior,
  getSeniorsByStatus,
  getSeniorStats,
} from '../controllers/seniorsController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllSeniors);
router.get('/stats', getSeniorStats);
router.get('/status/:status', getSeniorsByStatus);
router.get('/:id', getSeniorById);

// Protected routes (require authentication)
router.post('/', protect, createSenior);
router.put('/:id', protect, updateSenior);
router.delete('/:id', protect, deleteSenior);

export default router;
