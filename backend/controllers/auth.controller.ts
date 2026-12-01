import { Request, Response } from 'express';
import * as bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import { UserModel } from '../models/user.model';



export const register = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        const exists = await UserModel.findOne({ email });
        if (exists) return res.status(400).json({ message: 'Email already registered' });

        const user = await UserModel.create({ name, email, password });

        const JWT_SECRET = process.env.JWT_SECRET || 's3cr3t-key-example';
        const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '24h' });

        res.status(201).json({
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role}
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ message: 'Error registering the user', error });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const user = await UserModel.findOne({ email });
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

        const JWT_SECRET = process.env.JWT_SECRET || 's3cr3t-key-example';
        const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '24h' });

        res.json({
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role}
        });
    } catch (error) {
        console.error('Error :', error);
        res.status(500).json({ message: 'Login error', error });
    }
};