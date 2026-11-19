import 'dotenv/config';
import mongoose from 'mongoose';
import {seedProducts} from "./product.seeder";
import {seedUsers} from "./user.seeder";

async function runSeeder(){
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connecting to database....');

        await seedUsers();
        await seedProducts();

        console.log('Database seeded successfully');
    } catch (error) {
        console.log('Error seeding the database: ', error);
    } finally {
        await mongoose.disconnect();
    }
}

void runSeeder();