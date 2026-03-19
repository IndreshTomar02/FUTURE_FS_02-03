import express from 'express';
import { protect } from '../middleware/auth.js';
import { getProducts, getAllProducts, createProduct, updateProduct, deleteProduct } from '../controllers/productController.js';

const router = express.Router();
router.get('/', getProducts);
router.get('/all', protect, getAllProducts);
router.post('/', protect, createProduct);
router.put('/:id', protect, updateProduct);
router.delete('/:id', protect, deleteProduct);

export default router;
