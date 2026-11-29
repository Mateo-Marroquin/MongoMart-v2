import { Product } from "../interfaces/product.interface";
import { ProductModel } from "../models/product.model";

const defaultProducts: Product[] = [
    {
        name: 'Apple',
        price: 12.99,
        stock: 100,
        area: 'grocery',
        imgUrl: 'https://images.pexels.com/photos/1510392/pexels-photo-1510392.jpeg'
    },
    {
        name: 'Banana',
        price: 12.99,
        stock: 100,
        area: 'grocery',
        imgUrl: 'https://images.pexels.com/photos/30893278/pexels-photo-30893278.jpeg'
    },
    {
        name: 'Keyboard',
        price: 89.99,
        stock: 15,
        area: 'electronics',
        imgUrl: 'https://images.pexels.com/photos/32545883/pexels-photo-32545883.jpeg'
    },
    {
        name: 'Laptop',
        price: 500.00,
        stock: 20,
        area: 'electronics',
        imgUrl: 'https://images.pexels.com/photos/8533594/pexels-photo-8533594.jpeg'
    },
    {
        name: 'Shampoo',
        price: 10.00,
        stock: 100,
        area: 'personal care',
        imgUrl: 'https://images.pexels.com/photos/13573920/pexels-photo-13573920.jpeg'
    },
    {
        name: 'Soap',
        price: 4.99,
        stock: 100,
        area: 'personal care',
        imgUrl: 'https://images.pexels.com/photos/3940337/pexels-photo-3940337.jpeg'
    }
];

export async function seedProducts(){
    try{
        await ProductModel.deleteMany({});

        await ProductModel.insertMany(defaultProducts);
        console.log('Products table seeded successfully');
    } catch (error){
        console.log('Error seeding the Products table: ', error);
    }
}