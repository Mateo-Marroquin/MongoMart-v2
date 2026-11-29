import { Router } from "express";
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct, getProductsByArea} from "../controllers/product.controller";

const router = Router();

router.get('/', getProducts);
router.post('/', createProduct);
router.get('/area/:area', getProductsByArea);
router.get('/:id', getProductById);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

export default router;