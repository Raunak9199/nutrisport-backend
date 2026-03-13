import { Router } from 'express';
import * as orderController from './order.controller.js';
import { protect, restrictToAdmin } from '../../middleware/auth.middleware.js';

const router = Router();

router.use(protect);

router.post('/create', orderController.createOrder);
router.get('/my', orderController.getMyOrders);

// Admin only routes
router.patch('/:id/status', restrictToAdmin, orderController.updateOrderStatus);

export default router;
