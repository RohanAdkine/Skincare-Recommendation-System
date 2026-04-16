import express from 'express';
import {
  getProducts,
  getRecommendations,
  createProduct,
  deleteProduct,
} from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getProducts)
  .post(protect, admin, createProduct);

router.route('/recommend')
  .get(protect, getRecommendations);

router.route('/:id')
  .delete(protect, admin, deleteProduct);

export default router;
