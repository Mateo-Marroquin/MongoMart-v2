import { Router } from "express";
import {getOrders, createOrder, getOrderById} from "../controllers/order.controller";

const router = Router();

router.get('/', getOrders);
router.post('/', createOrder);
//router.get('/area/:area', getProductsByArea);
router.get('/:id', getOrderById);
//router.put('/:id', updateProduct);
//router.delete('/:id', deleteProduct);

export default router;