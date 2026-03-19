import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, default: 0, min: 0 },
  category: { type: String, required: true, trim: true },
  image: { type: String, default: '' },
  badge: { type: String, default: '' },
  description: { type: String, default: '' },
  comingSoon: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
