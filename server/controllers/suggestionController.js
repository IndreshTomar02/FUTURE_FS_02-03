import Suggestion from '../models/Suggestion.js';

export const createSuggestion = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: 'Suggestion text is required' });
    const suggestion = await Suggestion.create({ text });
    res.status(201).json(suggestion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getSuggestions = async (req, res) => {
  try {
    const suggestions = await Suggestion.find().sort({ pinned: -1, createdAt: -1 });
    res.json(suggestions);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateSuggestion = async (req, res) => {
  try {
    const suggestion = await Suggestion.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!suggestion) return res.status(404).json({ message: 'Suggestion not found' });
    res.json(suggestion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
