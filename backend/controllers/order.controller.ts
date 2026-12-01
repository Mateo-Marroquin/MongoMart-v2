import { Request, Response } from 'express';
import {OrderRepository} from "../repositories/order.repository";
import {Order} from "../interfaces/order.interface";

const orderRepository = new OrderRepository();

export const getOrders = async (req: Request, res: Response) => {
    try {
        const name = req.query.name;

        // if (name){
        //     await getProductsByName(req, res);
        //     return;
        // }

        const orders = await orderRepository.findAll();
        res.json(orders);
    } catch (error){
        res.status(500).json({
            message: 'Error obtaining orders: ', error
        });
    }
};

// export const getProductsByName = async (req: Request, res: Response) => {
//     try{
//         const name = req.query.name;
//         const products = await productRepository.findByName(name);
//
//         return res.status(200).json(products);
//
//     } catch (error){
//         return res.status(500).json({ message: 'Error finding products' });
//     }
// };

export const getOrderById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const order = await orderRepository.findById(id);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: 'Error obtaining order', error });
    }
};

// export const getProductsByArea = async (req: Request, res: Response) => {
//     try {
//         const { area } = req.params;
//         const products = await productRepository.findByArea(area);
//
//         res.json(products);
//     } catch (error) {
//         res.status(500).json({ error: 'Error finding products by area' });
//     }
// };

export const createOrder = async (req: Request, res: Response) => {
    try {
        const orderData: Order = req.body;

        const newOrder = await orderRepository.create(orderData);
        res.status(201).json(newOrder);
    } catch (error){
        res.status(400).json({
            message: 'Error creating order', error
        })
    }
};

// export const updateProduct = async (req: Request, res: Response) => {
//     try {
//         const { id } = req.params;
//         const productData: Partial<Product> = req.body;
//
//         const updatedProduct = await productRepository.update(id, productData);
//
//         if (!updatedProduct) {
//             return res.status(404).json({ message: 'Product not found' });
//         }
//
//         res.json(updatedProduct);
//     } catch (error) {
//         res.status(400).json({ message: 'Error updating product', error });
//     }
// };
//
// export const deleteProduct = async (req: Request, res: Response) => {
//     try {
//         const { id } = req.params;
//         const deletedProduct = await productRepository.delete(id);
//
//         if (!deletedProduct) {
//             return res.status(404).json({ message: 'Product not found' });
//         }
//
//         res.json({
//             message: 'Product deleted successfully',
//             product: deletedProduct
//         });
//     } catch (error) {
//         res.status(500).json({ message: 'Error deleting product', error });
//     }
// };
