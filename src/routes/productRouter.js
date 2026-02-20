import { Router } from 'express';
import { uploader } from '../utils/multerUtil.js';
import productController from '../controllers/productController.js';
import passport from "../config/passportConfig.js";
import { authorizeRole } from '../middleware/authorization.js';


const router = Router();

router.get('/', productController.getAllProducts);

router.get('/:pid', productController.getProductByID);

router.post('/', passport.authenticate('jwt', { session: false }) ,
  authorizeRole("admin"),
  uploader.array('thumbnail', 3),
  productController.createProduct);


router.put('/:pid', passport.authenticate("jwt", {session: false}),
  authorizeRole("admin"),
  uploader.array("thumbnails", 3),
  productController.updateProduct);


router.delete('/:pid',  passport.authenticate("jwt", {session: false}),
  authorizeRole("admin"),
  productController.deleteProduct);


export default router;