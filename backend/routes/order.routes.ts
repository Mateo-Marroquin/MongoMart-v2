import { Router } from "express";
import {getOrders, createOrder, getOrderById} from "../controllers/order.controller";
import {verifyToken} from "../middlewares/auth.middleware";

const router = Router();

router.get('/', verifyToken, getOrders);
router.post('/', verifyToken, createOrder);
router.get('/:id', verifyToken, getOrderById);

export default router;