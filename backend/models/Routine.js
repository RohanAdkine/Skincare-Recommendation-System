import mongoose from 'mongoose';

const routineSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    morning: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
        },
        completed: { type: Boolean, default: false }
      }
    ],
    night: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
        },
        completed: { type: Boolean, default: false }
      }
    ],
    date: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

const Routine = mongoose.model('Routine', routineSchema);
export default Routine;
