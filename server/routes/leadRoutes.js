import express from 'express';
import { protect } from '../middleware/auth.js';
import { createLead, getLeads, updateLead } from '../controllers/leadController.js';

const router = express.Router();
router.post('/', createLead);
router.get('/', protect, getLeads);
router.put('/:id', protect, updateLead);

export default router;
