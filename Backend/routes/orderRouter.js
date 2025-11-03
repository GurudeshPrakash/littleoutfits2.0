// orderRouter.js (cart-related actions)
import express from 'express';
import { addToCart, getUserCart, updateCart } from '../controllers/orderController.js';
import authUser from '../middleware/auth.js';

const orderRouter = express.Router();

// ✅ Get user's cart (Authenticated users)
orderRouter.post('/get', authUser, getUserCart);

// ✅ Add an item to the cart (Authenticated users)
orderRouter.post('/add', authUser, addToCart);

// ✅ Update cart items (Authenticated users)
orderRouter.post('/update', authUser, updateCart);

export default orderRouter;
