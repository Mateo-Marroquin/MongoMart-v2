import { Schema, model } from 'mongoose';
import { Order } from '../interfaces/order.interface';
import { CartItem } from '../interfaces/cart-item.interface';
import { Product } from '../interfaces/product.interface';

const productSubSchema = new Schema<Product>(
    {
        id: { type: String },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        stock: { type: Number, required: true },
        area: { type: String, required: true },
        imgUrl: { type: String },
    },
    { _id: false }
);

const cartItemSchema = new Schema<CartItem>(
    {
        product: { type: productSubSchema, required: true },
        quantity: { type: Number, required: true },
    },
    { _id: false }
);

const orderSchema = new Schema<Order>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        items: {
            type: [cartItemSchema],
            required: true,
        },
        total: {
            type: Number,
            required: true,
        },
        date: {
            type: Date,
            default: Date.now,
        },
        deliveryDate: {
            type: Date,
            default: () => {
                const days = Math.floor(Math.random() * 6) + 2;
                const date = new Date();
                date.setDate(date.getDate() + days);
                return date;
            },
        },
    }
);

export const OrderModel = model<Order>('Order', orderSchema);
