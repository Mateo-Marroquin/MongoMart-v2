import {Schema, model} from 'mongoose';
import {User} from "../interfaces/user.interface";

const userSchema = new Schema<User>(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        role: {
            type: String,
            enum: ['admin', 'user'],
            required: true,
        }
    },
);

export const UserModel = model<User>('User', userSchema);