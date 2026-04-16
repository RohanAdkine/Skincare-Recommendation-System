import express from 'express';
import {
  getMyRoutine,
  updateRoutine
} from '../controllers/routineController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getMyRoutine)
  .post(protect, updateRoutine);

export default router;
