import {Request, Response} from 'express';
import {OrderRepository} from "../repositories/order.repository";
import {Order} from "../interfaces/order.interface";

const orderRepository = new OrderRepository();

export const getOrders = async (req: Request, res: Response) => {
    try {
        const name = req.query.name;

        const orders = await orderRepository.findAll();
        res.json(orders);
    } catch (error) {
        res.status(500).json({
            message: 'Error obtaining orders: ', error
        });
    }
};

export const getOrderById = async (req: Request, res: Response) => {
    try {
        const {id} = req.params;
        const order = await orderRepository.findById(id);

        if (!order) {
            return res.status(404).json({message: 'Order not found'});
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({message: 'Error obtaining order', error});
    }
};

export const createOrder = async (req: Request, res: Response) => {
    try {
        const orderData: Order = req.body;

        const newOrder = await orderRepository.create(orderData);
        res.status(201).json(newOrder);
    } catch (error) {
        res.status(400).json({
            message: 'Error creating order', error
        })
    }
};

