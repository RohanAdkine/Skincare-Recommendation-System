import express from 'express';
import { checkIngredients } from '../controllers/ingredientController.js';

const router = express.Router();

router.post('/check', checkIngredients);

export default router;
