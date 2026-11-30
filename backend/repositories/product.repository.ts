import { ProductModel } from '../models/product.model';
import { Product } from '../interfaces/product.interface';
import {isValidObjectId} from "mongoose";

export class ProductRepository {
    async findAll(): Promise<Product[]> {
        return await ProductModel.find();
    }

    async findById(id: string): Promise<Product | null> {
        if (!isValidObjectId(id)) return null;
        return await ProductModel.findById(id);
    }

    async findByName(name: string): Promise<Product[] | null>{
        const cleanName = (name || '').trim();
        return await ProductModel.find({
            name: { $regex: cleanName, $options: 'i' }
        });
    }

    async findByArea(area: string): Promise<Product[]> {
        const cleanArea = area.toLowerCase().trim();

        return await ProductModel.find({ area: cleanArea });
    }

    async create(productData: Product): Promise<Product> {
        const product = new ProductModel(productData);
        return await product.save();
    }

    async update(id: string, productData: Partial<Product>): Promise<Product | null> {
        if (!isValidObjectId(id)) return null;
        return await ProductModel.findByIdAndUpdate(id, productData, {
            returnDocument: 'after',
            runValidators: true
        });
    }

    async delete(id: string): Promise<Product | null> {
        if (!isValidObjectId(id)) return null;
        return await ProductModel.findByIdAndDelete(id);
    }


}
