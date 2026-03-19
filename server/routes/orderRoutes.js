import express from 'express';
import { protect } from '../middleware/auth.js';
import { createOrder, getOrders, updateOrder } from '../controllers/orderController.js';

const router = express.Router();
router.post('/', createOrder);
router.get('/', protect, getOrders);
router.put('/:id', protect, updateOrder);

export default router;
