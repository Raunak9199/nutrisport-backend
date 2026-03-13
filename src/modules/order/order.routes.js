import { Router } from 'express';
import * as orderController from './order.controller.js';
import { protect } from '../../middleware/auth.middleware.js';

const router = Router();

router.use(protect);

router.post('/create', orderController.createOrder);
router.get('/my', orderController.getMyOrders);

export default router;
