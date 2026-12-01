import {OrderModel} from "../models/order.model";
import {Order} from "../interfaces/order.interface";
import {isValidObjectId} from "mongoose";
import {ProductModel} from "../models/product.model";

export class OrderRepository {
    async findAll(): Promise<Order[]> {
        return await OrderModel.find();
    }

    async findById(id: string): Promise<Order | null> {
        if (!isValidObjectId(id)) return null;
        return await OrderModel.findById(id);
    }

    async findByUserId(userId: string): Promise<Order[]> {
        return await OrderModel.find({ userId });
    }

    async create(orderData: Order): Promise<Order> {
        for (const item of orderData.items) {
            const product = await ProductModel.findById(item.product.id);

            if (!product || product.stock < item.quantity) {
                throw new Error(`Stock insuficiente para ${product?.name || 'el producto'}`);
            }
        }

        const order = new OrderModel(orderData);
        const savedOrder = await order.save();

        for (const item of orderData.items) {
            await ProductModel.findByIdAndUpdate(item.product.id, {
                $inc: { stock: -item.quantity }
            });
        }

        return savedOrder;
    }

}
