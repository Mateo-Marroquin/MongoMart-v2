import {User} from '../interfaces/user.interface';
import {UserModel} from "../models/user.model";

const defaultUsers: User[] = [
    {name: 'Admin', email: 'admin@example.com', role: 'admin'},
    {name: 'Mateo', email: 'mateo@example.com', role: 'user'}
];

export async function seedUsers(){
    try{
        await UserModel.deleteMany({});

        await UserModel.insertMany(defaultUsers);
        console.log('Users table seeded successfully');
    } catch (error){
        console.log('Error seeding the Users table: ', error);
    }
}