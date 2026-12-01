import 'dotenv/config';
import mongoose from 'mongoose';
import {seedProducts} from "./product.seeder";
import {seedUsers} from "./user.seeder";
import {OrderModel} from "../models/order.model";

async function runSeeder(){
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mongomart-db');
        console.log('Connecting to database....');

        await seedUsers();
        await seedProducts();
        await OrderModel.deleteMany({});

        console.log('Database seeded successfully');
    } catch (error) {
        console.log('Error seeding the database: ', error);
    } finally {
        await mongoose.disconnect();
    }
}

void runSeeder();