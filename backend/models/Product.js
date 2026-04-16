import mongoose from 'mongoose';

const productSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true }, // 'cleanser', 'toner', 'serum', 'moisturizer', 'sunscreen'
    ingredients: [{ type: String }],
    skinTypes: [{ type: String }], // 'oily', 'dry', 'combination', 'sensitive', 'normal'
    concerns: [{ type: String }], // 'acne', 'dark spots', 'aging', 'dryness', 'redness'
    price: { type: Number, required: true },
    budgetLevel: { type: String }, // 'low', 'medium', 'high'
    approved: { type: Boolean, default: false }, // Approved by dermatologist
    image: { type: String } // Product image URL
  },
  { timestamps: true }
);

const Product = mongoose.model('Product', productSchema);
export default Product;
