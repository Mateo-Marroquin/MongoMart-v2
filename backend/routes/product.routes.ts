import { Router } from "express";
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct, getProductsByArea} from "../controllers/product.controller";
import {verifyToken} from "../middlewares/auth.middleware";

const router = Router();

router.get('/', getProducts);
router.post('/', verifyToken, createProduct);
router.get('/area/:area', getProductsByArea);
router.get('/:id', getProductById);
router.put('/:id', verifyToken, updateProduct);
router.delete('/:id', verifyToken, deleteProduct);

export default router;