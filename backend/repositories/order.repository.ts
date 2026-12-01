import {OrderModel} from "../models/order.model";
import {Order} from "../interfaces/order.interface";
import {isValidObjectId} from "mongoose";

export class OrderRepository {
    async findAll(): Promise<Order[]> {
        return await OrderModel.find();
    }

    async findById(id: string): Promise<Order | null> {
        if (!isValidObjectId(id)) return null;
        return await OrderModel.findById(id);
    }

    // async findByName(name: string): Promise<Product[] | null>{
    //     const cleanName = (name || '').trim();
    //     return await ProductModel.find({
    //         name: { $regex: cleanName, $options: 'i' }
    //     });
    // }

    // async findByArea(area: string): Promise<Product[]> {
    //     const cleanArea = area.toLowerCase().trim();
    //
    //     return await ProductModel.find({ area: cleanArea });
    // }

    async create(orderData: Order): Promise<Order> {
        const order = new OrderModel(orderData);
        return await order.save();
    }

    // async update(id: string, productData: Partial<Product>): Promise<Product | null> {
    //     if (!isValidObjectId(id)) return null;
    //     return await ProductModel.findByIdAndUpdate(id, productData, {
    //         returnDocument: 'after',
    //         runValidators: true
    //     });
    // }

    // async delete(id: string): Promise<Product | null> {
    //     if (!isValidObjectId(id)) return null;
    //     return await ProductModel.findByIdAndDelete(id);
    // }

}
