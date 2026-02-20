import { Router } from 'express';
import viewsController from '../controllers/viewsController.js';

const router = Router();


router.get('/products', viewsController.getAllProducts);

router.get('/realtimeproducts', viewsController.getRealTimeProducts);

router.get('/cart/:cid', viewsController.getProductsFromCartByID);

export default router;