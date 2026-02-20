import { Router } from 'express';
import cartController from '../controllers/cartController.js';
import passport from "../config/passportConfig.js"; 
import { authorizeRole } from "../middleware/authorization.js";


const router = Router();

router.get('/:cid', cartController.getCartByID);


router.post('/',
  passport.authenticate('jwt', { session: false }),
  authorizeRole("user"),
  cartController.createCart
);





router.post('/:cid/product/:pid', passport.authenticate('jwt', { session: false }),
authorizeRole("user"), cartController.addProductByID );





router.delete('/:cid/product/:pid', cartController.deleteProductByID);

router.put('/:cid', cartController.updateAllProducts);

router.put('/:cid/product/:pid', cartController.updateProductByID);

router.delete('/:cid', cartController.deleteAllProducts);



router.post( '/:cid/purchase', passport.authenticate('jwt', { session: false }), authorizeRole("user"), 
 cartController.purchaseCart );






export default router;








