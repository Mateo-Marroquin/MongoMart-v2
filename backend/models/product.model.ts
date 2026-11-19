import {Schema, model} from 'mongoose';
import {Product} from "../interfaces/product.interface";

const productSchema = new Schema<Product>(
    {
        name: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        stock: {
            type: Number,
            required: true,
        },
        area: {
            type: String,
            required: true,
        },
        imgUrl: {
            type: String,
            required: true,
            default: "https://picsum.photos/200",
        }
    }
);

export const ProductModel = model<Product>('Product', productSchema);