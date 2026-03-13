import { Router } from 'express';
import * as authController from './auth.controller.js';
import { protect } from '../../middleware/auth.middleware.js';

const router = Router();

router.post('/signup', authController.signup);
router.post('/login', authController.login);

router.use(protect);

router.get('/profile', authController.getProfile);
router.put('/profile', authController.updateProfile);

export default router;
