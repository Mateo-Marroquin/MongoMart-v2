import { Request, Response } from 'express';
import { ProductRepository } from "../repositories/product.repository";
import { Product } from "../interfaces/product.interface";

const productRepository = new ProductRepository();

export const getProducts = async (req: Request, res: Response) => {
    try {
        const name = req.query.name;

        if (name) {
            await getProductsByName(req, res);
            return;
        }

        const products = await productRepository.findAll();
        res.json(products);
    } catch (error) {
        res.status(500).json({
            message: 'Error obtaining products: ', error
        });
    }
};

export const getProductsByName = async (req: Request, res: Response) => {
    try {
        const name = req.query.name as string;
        const products = await productRepository.findByName(name);

        return res.status(200).json(products);

    } catch (error) {
        return res.status(500).json({ message: 'Error finding products' });
    }
};

export const getProductById = async (req: Request, res: Response) => {
    try {
        const id = req.params['id'] as string;
        const product = await productRepository.findById(id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error obtaining product', error });
    }
};

export const getProductsByArea = async (req: Request, res: Response) => {
    try {
        const area = req.params['area'] as string;
        const products = await productRepository.findByArea(area);

        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Error finding products by area' });
    }
};

export const createProduct = async (req: Request, res: Response) => {
    try {
        const productData: Product = req.body;

        const newProduct = await productRepository.create(productData);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(400).json({
            message: 'Error creating product', error
        });
    }
};

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const id = req.params['id'] as string;
        const productData: Partial<Product> = req.body;

        const updatedProduct = await productRepository.update(id, productData);

        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json(updatedProduct);
    } catch (error) {
        res.status(400).json({ message: 'Error updating product', error });
    }
};

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const id = req.params['id'] as string;
        const deletedProduct = await productRepository.delete(id);

        if (!deletedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json({
            message: 'Product deleted successfully',
            product: deletedProduct
        });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting product', error });
    }
};