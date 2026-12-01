import {User} from '../interfaces/user.interface';
import {UserModel} from "../models/user.model";

const defaultUsers: User[] = [
    {name: 'Admin', email: 'admin@example.com', password: 'admin123',role: 'admin'},
    {name: 'User', email: 'user@example.com', password: 'user123' ,role: 'user'}
];

export async function seedUsers(){
    try{
        await UserModel.deleteMany({});

        for (const user of defaultUsers) {
            await UserModel.create(user);
        }

        console.log('Users table seeded successfully');
    } catch (error){
        console.log('Error seeding the Users table: ', error);
    }
}