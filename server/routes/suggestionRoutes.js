import express from 'express';
import { protect } from '../middleware/auth.js';
import { createSuggestion, getSuggestions, updateSuggestion } from '../controllers/suggestionController.js';

const router = express.Router();
router.post('/', createSuggestion);
router.get('/', protect, getSuggestions);
router.put('/:id', protect, updateSuggestion);

export default router;
