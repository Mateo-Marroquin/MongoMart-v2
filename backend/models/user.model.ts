import {Schema, model} from 'mongoose';
import * as bcrypt from 'bcryptjs';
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
        password: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: ['admin', 'user'],
            default: 'user',
            required: true,
        }
    },
);

userSchema.pre('save', async function (){
   if(!this.isModified('password')) return;

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

export const UserModel = model<User>('User', userSchema);