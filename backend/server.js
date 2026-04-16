import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';

import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';
import routineRoutes from './routes/routineRoutes.js';
import ingredientRoutes from './routes/ingredientRoutes.js';

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Main Routes
app.use('/api/auth', userRoutes); // register & login
app.use('/api/user', userRoutes); // profile
app.use('/api/products', productRoutes);
app.use('/api/routine', routineRoutes);
app.use('/api/ingredient', ingredientRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`));
