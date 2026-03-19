import express from 'express';
import { protect } from '../middleware/auth.js';
import { getSummary, getMonthlyTrends, getTopProducts, getLowStock } from '../controllers/analyticsController.js';

const router = express.Router();
router.get('/summary', protect, getSummary);
router.get('/trends', protect, getMonthlyTrends);
router.get('/top-products', protect, getTopProducts);
router.get('/low-stock', protect, getLowStock);

export default router;
