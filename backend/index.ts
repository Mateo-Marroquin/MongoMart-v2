import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import productRoutes from "./routes/product.routes";
import mongoose from "mongoose";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use('/api/products', productRoutes);

mongoose.connect(process.env.MONGO_URI || '3000').then(()=>{
  console.log('Connected to MongoDB');
  app.listen(PORT,() => {
    console.log('Server running in port: ', PORT)
  })
}).catch((err) => console.log('Connection error: ', err));