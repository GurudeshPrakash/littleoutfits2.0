// getorderRouter.js (for order-related actions)
import express from 'express';
import { placeOrder, allOrder, userOrder, updateOrder } from '../controllers/getorderController.js';
import authUser from '../middleware/auth.js';

const getorderRouter = express.Router();

// ✅ Get all orders (Admin feature)
getorderRouter.get('/list', allOrder);

// ✅ Update order status (Admin feature)
getorderRouter.put('/status', updateOrder);

// ✅ Place an order
getorderRouter.post('/place', placeOrder); // Keep this route as it is

// ✅ Get user orders (Authenticated users)
getorderRouter.get('/userorders', authUser, userOrder);

export default getorderRouter;
