// @desc    Check ingredients for harsh/harmful ones
// @route   POST /api/ingredient/check
// @access  Public
export const checkIngredients = (req, res) => {
  const { ingredients } = req.body; // Expecting a string or array of strings

  if (!ingredients) {
    return res.status(400).json({ message: 'Please provide ingredients to check' });
  }

  // Hardcoded list of commonly harsh/irritating ingredients for MVP
  const harmfulList = [
    'alcohol', 'denatured alcohol', 'parabens', 'sulfates', 'sls', 'sles',
    'fragrance', 'perfume', 'essential oils', 'mineral oil', 'oxybenzone'
  ];

  let inputList = [];
  if (typeof ingredients === 'string') {
    inputList = ingredients.split(',').map(i => i.trim().toLowerCase());
  } else if (Array.isArray(ingredients)) {
    inputList = ingredients.map(i => i.toLowerCase());
  }

  const flagged = inputList.filter(ingredient => 
    harmfulList.some(harmful => ingredient.includes(harmful))
  );

  res.json({
    safe: flagged.length === 0,
    flaggedIngredients: flagged,
    message: flagged.length > 0 
      ? `Found ${flagged.length} potentially harsh ingredients.` 
      : 'Ingredients look generally safe!'
  });
};
