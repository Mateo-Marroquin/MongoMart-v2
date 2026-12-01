import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';



export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization; // Bearer
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ message: 'Access Denied, missing token' });

    try {
        const JWT_SECRET = process.env.JWT_SECRET || 's3cr3t-key-example';
        const decoded = jwt.verify(token, JWT_SECRET);
        (req as any).user = decoded;
        next();
    } catch {
        res.status(403).json({ message: 'Invalid or expired token' });
    }
};