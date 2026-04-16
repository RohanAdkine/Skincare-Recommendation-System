import Routine from '../models/Routine.js';

// @desc    Get user's routines (latest)
// @route   GET /api/routine
// @access  Private
export const getMyRoutine = async (req, res) => {
  try {
    // Get today's routine or create one if it doesn't exist
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let routine = await Routine.findOne({
      user: req.user._id,
      date: { $gte: today }
    }).populate('morning.product').populate('night.product');

    if (!routine) {
      // Find latest routine and copy it over to today
      const lastRoutine = await Routine.findOne({ user: req.user._id }).sort({ date: -1 });
      
      const newRoutineData = {
        user: req.user._id,
        morning: lastRoutine ? lastRoutine.morning.map(item => ({ product: item.product, completed: false })) : [],
        night: lastRoutine ? lastRoutine.night.map(item => ({ product: item.product, completed: false })) : [],
      };

      routine = await Routine.create(newRoutineData);
      routine = await routine.populate('morning.product');
      routine = await routine.populate('night.product');
    }

    res.json(routine);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update routine (e.g. check off an item or add a product)
// @route   POST /api/routine
// @access  Private
export const updateRoutine = async (req, res) => {
  try {
    const { morning, night } = req.body;
    
    // Simplification: update today's routine directly
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let routine = await Routine.findOne({
      user: req.user._id,
      date: { $gte: today }
    });

    if (routine) {
      routine.morning = morning || routine.morning;
      routine.night = night || routine.night;
      const updated = await routine.save();
      res.json(updated);
    } else {
      const newRoutine = await Routine.create({
        user: req.user._id,
        morning: morning || [],
        night: night || []
      });
      res.status(201).json(newRoutine);
    }
  } catch (error) {
    res.status(400).json({ message: 'Invalid data' });
  }
};
