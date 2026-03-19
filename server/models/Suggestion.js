import mongoose from 'mongoose';

const suggestionSchema = new mongoose.Schema({
  text: { type: String, required: true, trim: true },
  pinned: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('Suggestion', suggestionSchema);
