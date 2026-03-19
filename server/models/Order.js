import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  products: [{
    name: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  }],
  total: { type: Number, required: true, min: 0 },
  status: {
    type: String,
    enum: ['Pending', 'Shipped', 'Delivered'],
    default: 'Pending',
  },
  customerName: { type: String, default: 'Guest' },
  customerEmail: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
