import Product from '../models/Product.js';

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get recommended products based on user profile
// @route   GET /api/products/recommend
// @access  Private
export const getRecommendations = async (req, res) => {
  try {
    const { skinType, budget, concerns } = req.user;

    // Build query - match skinType (or 'all' skin types products)
    let query = {};
    if (skinType) {
      query.skinTypes = { $in: [skinType, 'all'] };
    }

    const products = await Product.find(query).lean(); // .lean() returns plain objects

    // Score products by concern match, budget match, and dermatologist approval
    const scoredProducts = products.map(product => {
      let score = 0;
      if (product.budgetLevel === budget) score += 2;

      const userConcerns = concerns || [];
      const matchedConcerns = product.concerns.filter(c => userConcerns.includes(c));
      score += matchedConcerns.length * 3;

      if (product.approved) score += 5; // Dermatologist approved boost

      return { ...product, matchScore: score };
    });

    // Sort by descending score
    scoredProducts.sort((a, b) => b.matchScore - a.matchScore);

    res.json(scoredProducts.slice(0, 12)); // Return top 12
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid product data' });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    await product.deleteOne();
    res.json({ message: 'Product removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};
