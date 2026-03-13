import { Router } from 'express';
import * as productController from './product.controller.js';
import { protect, restrictToAdmin } from '../../middleware/auth.middleware.js';
import { uploadProductThumbnail } from '../../middleware/upload.middleware.js';

const router = Router();

// Public routes
router.get('/', productController.getAllProducts);
router.get('/popular', productController.getPopularProducts);
router.get('/discounted', productController.getDiscountedProducts);
router.get('/new', productController.getNewProducts);
router.get('/category/:category', productController.getProductsByCategory);
router.get('/:id', productController.getProduct);

// Admin-only routes
router.use(protect, restrictToAdmin);

router.post('/', uploadProductThumbnail, productController.createProduct);
router.put('/:id', uploadProductThumbnail, productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

export default router;
