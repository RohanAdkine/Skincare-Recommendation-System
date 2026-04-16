import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';
import Routine from './models/Routine.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await Routine.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    // Create Admin User
    const createdUsers = await User.create([
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123', // Will be hashed by pre-save hook
        role: 'Admin'
      },
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        role: 'User',
        skinType: 'oily',
        concerns: ['acne'],
        budget: 'low'
      }
    ]);

    const adminUser = createdUsers[0]._id;

    // Create sample products
    const products = [
      {
        name: 'Gentle Foaming Cleanser',
        brand: 'CeraVe',
        category: 'cleanser',
        ingredients: ['Ceramides', 'Niacinamide', 'Hyaluronic Acid'],
        skinTypes: ['oily', 'combination', 'normal'],
        concerns: ['acne', 'oiliness'],
        price: 15.99,
        budgetLevel: 'low',
        approved: true,
      },
      {
        name: 'Hydrating Facial Cleanser',
        brand: 'CeraVe',
        category: 'cleanser',
        ingredients: ['Ceramides', 'Hyaluronic Acid'],
        skinTypes: ['dry', 'sensitive', 'normal'],
        concerns: ['dryness', 'redness'],
        price: 14.99,
        budgetLevel: 'low',
        approved: true,
      },
      {
        name: 'BHA Liquid Exfoliant',
        brand: 'Paula\'s Choice',
        category: 'toner',
        ingredients: ['Salicylic Acid', 'Green Tea Extract'],
        skinTypes: ['oily', 'combination'],
        concerns: ['acne', 'dark spots'],
        price: 32.00,
        budgetLevel: 'medium',
        approved: true,
      },
      {
        name: 'Vitamin C Serum',
        brand: 'SkinCeuticals',
        category: 'serum',
        ingredients: ['L-ascorbic acid', 'Vitamin E', 'Ferulic Acid'],
        skinTypes: ['all'],
        concerns: ['dark spots', 'aging'],
        price: 169.00,
        budgetLevel: 'high',
        approved: true,
      },
      {
        name: 'Daily Moisturizing Lotion',
        brand: 'CeraVe',
        category: 'moisturizer',
        ingredients: ['Ceramides', 'Hyaluronic Acid'],
        skinTypes: ['dry', 'normal'],
        concerns: ['dryness'],
        price: 13.99,
        budgetLevel: 'low',
        approved: true,
      },
      {
        name: 'Oil-Free Moisture',
        brand: 'Neutrogena',
        category: 'moisturizer',
        ingredients: ['Water', 'Glycerin'],
        skinTypes: ['oily', 'combination'],
        concerns: ['oiliness', 'acne'],
        price: 11.99,
        budgetLevel: 'low',
        approved: true,
      },
      {
        name: 'Anthelios Melt-in Milk Sunscreen SPF 100',
        brand: 'La Roche-Posay',
        category: 'sunscreen',
        ingredients: ['Avobenzone', 'Homosalate', 'Octisalate', 'Octocrylene'],
        skinTypes: ['all'],
        concerns: ['aging', 'sun damage'],
        price: 35.99,
        budgetLevel: 'medium',
        approved: true,
      }
    ];

    await Product.insertMany(products);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error with data import: ${error}`);
    process.exit(1);
  }
};

importData();
