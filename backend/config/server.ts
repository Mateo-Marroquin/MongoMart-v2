import express, { Application } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import productRoutes from '../routes/product.routes';
import orderRoutes from "../routes/order.routes";
import authRoutes from "../routes/auth.routes";

export class Server {
    private app: Application;
    private readonly port: String;
    private paths = {
        products: '/api/products',
        users: '/api/users',
        orders: '/api/orders',
        auth: '/api/auth'
    }

    constructor() {
        this.app = express();
        this.port = process.env.PORT || '8080';

        void this.connectDB();
        this.middlewares();
        this.routes();
    }

    private async connectDB() {
        const mongoUri = process.env.MONGO_URI;
        if (!mongoUri) throw new Error('MONGO_URI is not defined in .env file.');

        try {
            await mongoose.connect(mongoUri);
            console.log('Connection to MongoDB created successfully');
        } catch (error) {
            console.error('Error connecting to MongoDB:', error);
        }
    }

    private middlewares() {
        this.app.use(cors());
        this.app.use(express.json());
    }

    private routes() {
        this.app.use(this.paths.products, productRoutes);
        this.app.use(this.paths.orders, orderRoutes);
        this.app.use(this.paths.auth, authRoutes);
    }

    public listen() {
        this.app.listen(this.port, () => {
            console.log('Server running in port: ', this.port);
        });
    }
}