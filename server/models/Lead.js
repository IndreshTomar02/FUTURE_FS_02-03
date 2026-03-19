import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  message: { type: String, default: '' },
  status: {
    type: String,
    enum: ['New', 'Contacted', 'Converted'],
    default: 'New',
  },
  notes: [{
    text: { type: String },
    addedAt: { type: Date, default: Date.now },
  }],
}, { timestamps: true });

export default mongoose.model('Lead', leadSchema);
